import { AsyncPipe, DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonComponent } from '@app/components/button/button.component';
import { HeaderComponent } from '@app/components/header/header.component';
import { InputSwitchComponent } from '@app/components/input-switch/input-switch.component';
import { PYRCoords, XYZCoords } from '@app/models/coords.model';
import { ExperimentObject } from '@app/models/experiment-object.model';
import {
  ExperimentViewData,
  ExperimentViewInfo,
  ExperimentViewInfoGetResponse,
} from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { FormatTimePipe } from '@app/pipes/format-time/format-time.pipe';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { AppStateService } from '@app/state-management/app-state.service';
import { createObject } from '@app/utils/3d-view.utils';
import {
  interpolatePosition,
  interpolateRotation,
} from '@app/utils/interpolation.utils';
import { Observable, of, take, tap } from 'rxjs';
import * as THREE from 'three';
import { OrbitControls } from 'three-orbitcontrols-ts';
import {
  BACKGROUND_COLOR,
  CAMERA_FAR,
  CAMERA_FOV,
  CAMERA_NEAR,
  LIGHT_COLOR,
  LIGHT_INTENSITY,
  LIGHT_POSITION_X,
  LIGHT_POSITION_Y,
  LIGHT_POSITION_Z,
  MAX_PIXEL_RATIO,
  MAX_ZOOM_DISTANCE,
  MIN_ZOOM_DISTANCE,
  ZOOM_SPEED,
} from './experiment-3d-viewer.config';
import { FrameInfo } from './experiment-3d-viewer.model';

@Component({
  selector: 'app-experiment-3d-viewer',
  templateUrl: './experiment-3d-viewer.component.html',
  imports: [
    FormsModule,
    AsyncPipe,
    FormatTimePipe,
    ButtonComponent,
    HeaderComponent,
    InputSwitchComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experiment3DViewerComponent implements OnInit, OnDestroy {
  private readonly appStateService = inject(AppStateService);
  private readonly experimentApiService = inject(ExperimentApiFacadeService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);

  private readonly canvas =
    viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private animationId?: number;
  private orbitControls!: OrbitControls;
  private sceneCenter = new THREE.Vector3();

  // Zoom Properties
  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2();

  // Objetos 3D del experimento
  private rightHand!: THREE.Group;
  private leftHand!: THREE.Group;
  private head!: THREE.Group;
  private objects: THREE.Object3D[] = [];

  // Control de tiempo
  private startTime = signal(0);
  private experimentView =
    signal<Nullable<ExperimentViewInfoGetResponse>>(null);
  private experimentData = computed(
    () => this.experimentView()?.experimentData ?? [],
  );

  protected fileName = computed(() => this.experimentView()?.fileName ?? '');

  protected experimentViewInfo$ = this.populateExperimentViewInfo$();
  protected totalTime = computed(() => this.experimentView()?.totalTime ?? 0);
  protected totalFrames = computed(() => this.experimentData().length);

  protected frameInfo = signal<Nullable<FrameInfo>>(null);
  protected isPlaying = signal(false);
  protected interpolateFrames = signal(false);
  protected currentTime = signal(0);
  protected showLabels = signal(true);

  constructor() {
    this.updateHandsEffect();
    this.updateHeadEffect();
    this.updateObjectsEffect();
  }

  ngOnInit(): void {
    this.initializeScene();
    this.animate();
  }

  ngOnDestroy(): void {
    if (!this.animationId) return;
    cancelAnimationFrame(this.animationId);
    this.orbitControls?.dispose();

    // Limpiar event listeners
    const canvas = this.canvas().nativeElement;
    canvas.removeEventListener('wheel', this.onMouseWheel);
    canvas.removeEventListener('mousemove', this.onMouseMove);
  }

  protected goBack(): void {
    this.router.navigate(['../..'], { relativeTo: this.route });
  }

  protected play(): void {
    if (this.isPlaying()) return;

    this.isPlaying.set(true);
    this.startTime.set(Date.now() - this.currentTime());
  }

  protected pause(): void {
    this.isPlaying.set(false);
  }

  protected reset(): void {
    this.isPlaying.set(false);
    this.updateExperimentState(0);
  }

  protected seek(event: Event): void {
    this.pause();
    const target = event.target as HTMLInputElement;
    const targetTime = parseFloat(target.value);
    this.updateExperimentState(targetTime);
  }

  protected nextFrame(): void {
    const experimentData = this.experimentData();
    const currentIndex = this.frameInfo()?.index ?? 0;
    const nextIndex = Math.min(currentIndex + 1, experimentData.length - 1);
    if (nextIndex === currentIndex) return;

    const nextFrameTime = experimentData[nextIndex].millisecond + 1;
    this.updateExperimentState(nextFrameTime);
  }

  protected previousFrame(): void {
    const experimentData = this.experimentData();
    const { index } = this.frameInfo() ?? {};
    if (!experimentData || !index) return;

    const prevIndex = Math.max(index - 1, 0);
    if (prevIndex === index) return;

    const prevFrame = experimentData[prevIndex];
    const frameTime = prevFrame.millisecond;
    this.updateExperimentState(frameTime);
  }

  protected resetCamera(): void {
    if (!this.orbitControls) return;
    this.adjustCameraToFitScene();
  }

  protected toggleAutoRotate(): void {
    if (!this.orbitControls) return;
    this.orbitControls.autoRotate = !this.orbitControls.autoRotate;
  }

  protected toggleLabels(showLabels: boolean): void {
    this.objects.forEach((object) => {
      object.traverse((child) => {
        if (child instanceof THREE.Sprite) {
          child.visible = showLabels;
        }
      });
    });
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());

    if (this.isPlaying()) {
      const currentTime = Date.now() - this.startTime();
      if (currentTime > this.totalTime()) return;

      this.updateExperimentState(currentTime);
    }

    if (this.orbitControls) {
      this.orbitControls.update();
    }

    this.renderer.render(this.scene, this.camera);
  }

  private updateExperimentState(time: number): void {
    this.currentTime.set(time);
    this.frameInfo.set(this.populateFrameInfo(time));
  }

  private initializeScene(): void {
    // Configurar escena
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(BACKGROUND_COLOR);

    // Obtener dimensiones del contenedor
    const container = this.canvas().nativeElement.parentElement!;
    const width = container.clientWidth;
    const height = container.clientHeight;

    this.camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      width / height,
      CAMERA_NEAR,
      CAMERA_FAR,
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas().nativeElement,
      antialias: true,
    });

    // Configurar tamaño y pixel ratio para evitar borrosidad
    this.renderer.setSize(width, height);
    const devicePixelRatio = this.document.defaultView?.devicePixelRatio ?? 1;
    const pixelRatio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO);
    this.renderer.setPixelRatio(pixelRatio);

    // Luces
    this.setupUniformLighting();

    // Configurar cámara
    this.setupCameraControls();

    // Zoom
    this.addZoomEventListeners();

    // Agregar listener para resize
    this.addResizeListener();
  }

  private setupUniformLighting(): void {
    const directionalLight = new THREE.DirectionalLight(
      LIGHT_COLOR,
      LIGHT_INTENSITY,
    );
    directionalLight.position.set(
      LIGHT_POSITION_X,
      LIGHT_POSITION_Y,
      LIGHT_POSITION_Z,
    );
    this.scene.add(directionalLight);

    // HemisphereLight simula la luz del cielo y del suelo
    const hemisphereLight = new THREE.HemisphereLight(
      0xffffff, // Color del cielo (arriba)
      0xffffff, // Color del suelo (abajo)
      0.5, // Intensidad
    );
    this.scene.add(hemisphereLight);

    // Luz ambiental adicional para asegurar uniformidad completa
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambientLight);
  }

  private addZoomEventListeners(): void {
    const canvas = this.canvas().nativeElement;

    canvas.addEventListener('wheel', (event) => this.onMouseWheel(event), {
      passive: false,
    });

    canvas.addEventListener('mousemove', (event) => this.onMouseMove(event));
  }

  private onMouseMove(event: MouseEvent): void {
    const canvas = this.canvas().nativeElement;
    const rect = canvas.getBoundingClientRect();

    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onMouseWheel(event: WheelEvent): void {
    event.preventDefault();
    const zoomDirection = event.deltaY > 0 ? -1 : 1;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const direction = this.raycaster.ray.direction.clone();
    const zoomDistance = zoomDirection * ZOOM_SPEED;

    const newPosition = this.camera.position.clone();
    newPosition.add(direction.multiplyScalar(zoomDistance));

    const targetDistance = newPosition.distanceTo(this.orbitControls.target);
    const shouldNotUpdateToNewPosition =
      targetDistance < MIN_ZOOM_DISTANCE || targetDistance > MAX_ZOOM_DISTANCE;

    if (shouldNotUpdateToNewPosition) return;
    this.camera.position.copy(newPosition);

    // Actualizar los controles de órbita
    if (!this.orbitControls) return;
    this.orbitControls.update();
  }

  private addResizeListener(): void {
    const resizeObserver = new ResizeObserver(() => {
      this.handleResize();
    });

    resizeObserver.observe(this.canvas().nativeElement.parentElement!);
  }

  private handleResize(): void {
    const container = this.canvas().nativeElement.parentElement!;
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width <= 0 || height <= 0) return;

    // Actualizar cámara
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    // Actualizar renderer
    const devicePixelRatio = this.document.defaultView?.devicePixelRatio ?? 1;
    const pixelRatio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO);

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(pixelRatio);
  }

  private createExperimentObjects(experimentView: ExperimentViewInfo): void {
    const { objects, experimentData } = experimentView;
    const initialFrame = experimentData.at(0);
    if (!initialFrame) return;

    // Crear representaciones 3D de las manos
    const rightHand = this.createRightHand(initialFrame);
    const leftHand = this.createLeftHand(initialFrame);
    if (!rightHand || !leftHand) return;

    this.rightHand = rightHand;
    this.leftHand = leftHand;
    this.head = this.createHead(initialFrame);

    this.scene.add(this.rightHand);
    this.scene.add(this.leftHand);
    this.scene.add(this.head);

    // Crear objetos del experimento
    this.createObjects(objects);

    // Calcular límites de la escena y ajustar cámara
    this.adjustCameraToFitScene();
  }

  private adjustCameraToFitScene(): void {
    // Calcular bounding box de todos los objetos
    const box = new THREE.Box3();

    // Incluir manos, cabeza y objetos experimentales
    box.expandByObject(this.rightHand);
    box.expandByObject(this.leftHand);
    box.expandByObject(this.head);
    this.objects.forEach((obj) => box.expandByObject(obj));

    // Calcular centro y tamaño de la escena
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    this.sceneCenter.copy(center);

    // Calcular distancia de cámara para ver toda la escena
    const fov = this.camera.fov * (Math.PI / 180);
    const cameraDistance = Math.abs(maxDim / (2 * Math.tan(fov / 2))) * 1.5; // Factor 1.5 para margen

    // Posicionar cámara
    this.camera.position.set(
      center.x + cameraDistance * 0.7,
      center.y + cameraDistance * 0.5,
      center.z + cameraDistance * 0.7,
    );

    this.camera.lookAt(center);

    if (!this.orbitControls) return;
    this.orbitControls.target.copy(center);
    this.orbitControls.update();
  }

  private setupCameraControls(): void {
    this.orbitControls = new OrbitControls(
      this.camera,
      this.renderer.domElement,
    );

    // Configuración de controles
    this.orbitControls.enableDamping = true; // Suavizado del movimiento
    this.orbitControls.dampingFactor = 0.05;
    // this.orbitControls.screenSpacePanning = false;

    // Límites de zoom
    this.orbitControls.minDistance = 10;
    this.orbitControls.maxDistance = 1000;

    // Límites de ángulo vertical (evitar que gire completamente)
    this.orbitControls.maxPolarAngle = Math.PI;

    // Velocidades de rotación y zoom
    this.orbitControls.rotateSpeed = 0.1;
    this.orbitControls.zoomSpeed = 0.2;
    // this.orbitControls.panSpeed = 0.8;

    // Auto-rotación (opcional)
    this.orbitControls.autoRotate = false;
    this.orbitControls.autoRotateSpeed = 2.0;
  }

  private createRightHand(
    initialFrame: ExperimentViewData,
  ): Nullable<THREE.Group> {
    const { rightHandPos, rightHandRot } = initialFrame;
    if (!rightHandPos || !rightHandRot) return null;

    return this.createHand(0xffdbac, rightHandPos, rightHandRot);
  }

  private createLeftHand(
    initialFrame: ExperimentViewData,
  ): Nullable<THREE.Group> {
    const { leftHandPos, leftHandRot } = initialFrame;
    if (!leftHandPos || !leftHandRot) return null;

    return this.createHand(0xffdbac, leftHandPos, leftHandRot);
  }

  private createHand(
    color: number,
    position: XYZCoords,
    rotation: PYRCoords,
  ): THREE.Group {
    const hand = new THREE.Group();

    // Crear geometría de la mano - tamaño realista en centímetros
    const palmGeometry = new THREE.BoxGeometry(8, 1.5, 12); // 8cm x 1.5cm x 12cm
    palmGeometry.center();
    const palmMaterial = new THREE.MeshLambertMaterial({ color });
    const palm = new THREE.Mesh(palmGeometry, palmMaterial);
    hand.add(palm);

    // Dedos más realistas
    for (let i = 0; i < 5; i++) {
      const fingerGeometry = new THREE.CylinderGeometry(0.8, 0.8, 6); // 0.8cm radio, 6cm largo
      fingerGeometry.center();
      const finger = new THREE.Mesh(fingerGeometry, palmMaterial);
      finger.position.x = (i - 2) * 1.8; // Espaciado entre dedos
      finger.position.z = 5; // Adelante de la palma
      hand.add(finger);
    }

    const { x, y, z } = position;
    const { pitch, yaw, roll } = rotation;

    hand.rotation.set(pitch, yaw, roll);
    hand.position.set(x, y, z);
    return hand;
  }

  private createHead(initialFrame: ExperimentViewData): THREE.Group {
    const head = new THREE.Group();
    const { headPos, headRot } = initialFrame;

    // Cabeza de tamaño realista (aprox 20cm de diámetro)
    const headGeometry = new THREE.SphereGeometry(10); // 10cm radio = 20cm diámetro
    const headMaterial = new THREE.MeshLambertMaterial({ color: 0xffdbac });
    const headMesh = new THREE.Mesh(headGeometry, headMaterial);
    head.add(headMesh);

    // Ojos para orientación
    const eyeGeometry = new THREE.SphereGeometry(1.5);
    const eyeMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });

    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-3, 2, -8);
    head.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(3, 2, -8);
    head.add(rightEye);

    const { x, y, z } = headPos;
    const { pitch, yaw, roll } = headRot;

    head.rotation.set(pitch, yaw, roll);
    head.position.set(x, y, z);

    return head;
  }

  private createObjects(experimentObjects: Nullable<ExperimentObject[]>): void {
    if (!experimentObjects?.length) return;

    experimentObjects.forEach((object, index) => {
      const newObject = createObject(object, index);
      this.objects.push(newObject);
      this.scene.add(newObject);
    });
  }

  private updateObjectCoords(
    object: Nullable<string>,
    position: Nullable<XYZCoords>,
    rotation: Nullable<PYRCoords>,
  ): void {
    const foundObject = this.objects.find(({ name }) => name === object);
    if (!object || !foundObject || !position || !rotation) return;

    this.setObjectCoords(foundObject, position, rotation);
  }

  private populateFrameInfo(time: number): FrameInfo {
    const experimentData = this.experimentData();
    let currentFrame: Nullable<ExperimentViewData> = null;
    let nextFrame: Nullable<ExperimentViewData> = null;
    let currentIndex = 0;

    for (let i = 0; i < experimentData.length - 1; i++) {
      const frameTime = experimentData[i].millisecond;
      const nextFrameTime = experimentData[i + 1].millisecond;

      if (time >= frameTime && time <= nextFrameTime) {
        currentFrame = experimentData[i];
        nextFrame = experimentData[i + 1];
        currentIndex = i;
        break;
      } else if (i === 0 && time < frameTime) {
        currentFrame = experimentData[i];
        nextFrame = experimentData[i + 1];
        currentIndex = i;
        break;
      }
    }

    if (!currentFrame) {
      const lastIndex = experimentData.length - 1;
      currentFrame = experimentData[experimentData.length - 1];
      return {
        index: lastIndex,
        currentFrame: currentFrame,
        nextFrame: null,
        t: 0,
      };
    }

    const currentTime = currentFrame.millisecond;
    const nextTime = nextFrame ? nextFrame.millisecond : currentTime;
    const t =
      nextTime > currentTime
        ? (time - currentTime) / (nextTime - currentTime)
        : 0;

    return {
      index: currentIndex,
      currentFrame: currentFrame,
      nextFrame,
      t: Math.max(0, Math.min(1, t)),
    };
  }

  private interpolateRightHand(frameInfo: Nullable<FrameInfo>): void {
    const { currentFrame, nextFrame, t } = frameInfo ?? {};
    if (!currentFrame) return;
    const { rightHandPos, rightHandRot } = currentFrame;
    const { rightHandPos: nextPos, rightHandRot: nextRot } = nextFrame ?? {};

    this.interpolateObject(
      this.rightHand,
      rightHandPos,
      rightHandRot,
      nextPos,
      nextRot,
      t,
    );
  }

  private interpolateLeftHand(frameInfo: Nullable<FrameInfo>): void {
    const { currentFrame, nextFrame, t } = frameInfo ?? {};
    if (!currentFrame) return;

    const { leftHandPos, leftHandRot } = currentFrame;
    const { leftHandPos: nextPos, leftHandRot: nextRot } = nextFrame ?? {};

    this.interpolateObject(
      this.leftHand,
      leftHandPos,
      leftHandRot,
      nextPos,
      nextRot,
      t,
    );
  }

  private interpolateHeadPosition(frameInfo: Nullable<FrameInfo>): void {
    const { currentFrame, nextFrame, t } = frameInfo ?? {};
    if (!currentFrame) return;

    const { headPos, headRot } = currentFrame;
    const { headPos: nextPos, headRot: nextRot } = nextFrame ?? {};
    this.interpolateObject(this.head, headPos, headRot, nextPos, nextRot, t);
  }

  private interpolateRightHandObjectPosition(
    frameInfo: Nullable<FrameInfo>,
  ): void {
    const { currentFrame, nextFrame, t } = frameInfo ?? {};
    if (!currentFrame) return;
    const { rightHandObjectPos, rightHandObjectRot, rightHandObject } =
      currentFrame;
    const { rightHandObjectPos: nextPos, rightHandObjectRot: nextRot } =
      nextFrame ?? {};
    const object = this.objects.find(({ name }) => name === rightHandObject);

    if (
      !rightHandObjectPos ||
      !rightHandObjectRot ||
      !nextPos ||
      !nextRot ||
      !object
    )
      return;

    this.interpolateObject(
      object,
      rightHandObjectPos,
      rightHandObjectRot,
      nextPos,
      nextRot,
      t,
    );
  }

  private interpolateLeftHandObjectPosition(
    frameInfo: Nullable<FrameInfo>,
  ): void {
    const { currentFrame, nextFrame, t } = frameInfo ?? {};
    if (!currentFrame) return;
    const { leftHandObjectPos, leftHandObjectRot, leftHandObject } =
      currentFrame;
    const { leftHandObjectPos: nextPos, leftHandObjectRot: nextRot } =
      nextFrame ?? {};
    const object = this.objects.find(({ name }) => name === leftHandObject);

    if (
      !leftHandObjectPos ||
      !leftHandObjectRot ||
      !nextPos ||
      !nextRot ||
      !object
    )
      return;

    this.interpolateObject(
      object,
      leftHandObjectPos,
      leftHandObjectRot,
      nextPos,
      nextRot,
      t,
    );
  }

  private interpolateObject(
    hand: THREE.Object3D,
    handPos: XYZCoords,
    handRot: PYRCoords,
    nextHandPos: XYZCoords | undefined,
    nextHandRot: PYRCoords | undefined,
    t?: number,
  ): void {
    if (!handPos || !handRot) return;

    if (!nextHandPos || !nextHandRot || !t)
      return this.setObjectCoords(hand, handPos, handRot);

    const interpolatedPos = interpolatePosition(handPos, nextHandPos, t);
    const interpolatedRot = interpolateRotation(handRot, nextHandRot, t);
    this.setObjectCoords(hand, interpolatedPos, interpolatedRot);
  }

  private setObjectCoords(
    object: THREE.Object3D,
    coords: XYZCoords,
    pyrCoords: PYRCoords,
  ): void {
    if (!object || !coords || !pyrCoords) return;
    const { x, y, z } = coords;
    const { pitch, yaw, roll } = pyrCoords;

    object.rotation.set(pitch, yaw, roll);
    object.position.set(x, y, z);
  }

  private updateHandsEffect(): void {
    effect(() => {
      const frameInfo = this.frameInfo();
      if (untracked(() => this.interpolateFrames())) {
        this.interpolateRightHand(frameInfo);
        this.interpolateLeftHand(frameInfo);
        return;
      }

      const { currentFrame } = frameInfo ?? {};
      if (!currentFrame) return;

      const { rightHandPos, leftHandPos, rightHandRot, leftHandRot } =
        currentFrame;

      this.setObjectCoords(this.rightHand, rightHandPos, rightHandRot);
      this.setObjectCoords(this.leftHand, leftHandPos, leftHandRot);
    });
  }

  private updateHeadEffect(): void {
    effect(() => {
      const frameInfo = this.frameInfo();
      if (untracked(() => this.interpolateFrames()))
        return this.interpolateHeadPosition(frameInfo);

      const { currentFrame } = frameInfo ?? {};
      if (!currentFrame) return;

      const { headPos, headRot } = currentFrame;
      return this.setObjectCoords(this.head, headPos, headRot);
    });
  }

  private updateObjectsEffect(): void {
    effect(() => {
      const frameInfo = this.frameInfo();
      if (untracked(() => this.interpolateFrames())) {
        this.interpolateRightHandObjectPosition(frameInfo);
        this.interpolateLeftHandObjectPosition(frameInfo);
        return;
      }

      const { currentFrame } = frameInfo ?? {};
      if (!currentFrame) return;

      const { rightHandObject, leftHandObject } = currentFrame;
      const { rightHandObjectPos, leftHandObjectPos } = currentFrame;
      const { rightHandObjectRot, leftHandObjectRot } = currentFrame;

      this.updateObjectCoords(
        rightHandObject,
        rightHandObjectPos,
        rightHandObjectRot,
      );
      this.updateObjectCoords(
        leftHandObject,
        leftHandObjectPos,
        leftHandObjectRot,
      );
    });
  }

  private populateExperimentViewInfo$(): Observable<
    Nullable<ExperimentViewInfoGetResponse>
  > {
    const selectedExperiment =
      this.appStateService.getValue('selectedExperiment')();
    if (!selectedExperiment) return of(null);

    return this.experimentApiService
      .getExperimentViewInfo(selectedExperiment)
      .pipe(
        take(1),
        tap((experiment) => this.createExperimentObjects(experiment)),
        tap(this.experimentView.set),
      );
  }
}
