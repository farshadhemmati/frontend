import { AsyncPipe, DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonComponent } from '@app/components/button/button.component';
import { ExperimentData } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { FormatTimePipe } from '@app/pipes/format-time/format-time.pipe';
import { ExperimentApiFacadeService } from '@app/services/experiment-api-facade.service';
import { AppStateService } from '@app/state-management/app-state.service';
import {
  parseCoords,
  parseTimeToMs,
} from '@app/utils/experiment-data-parse.utils';
import { Observable, of, tap } from 'rxjs';
import * as THREE from 'three';

@Component({
  selector: 'app-experiment-3d-viewer',
  templateUrl: './experiment-3d-viewer.component.html',
  imports: [AsyncPipe, FormatTimePipe, ButtonComponent],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experiment3DViewerComponent implements OnInit, OnDestroy {
  private readonly appStateService = inject(AppStateService);
  private readonly experimentApiService = inject(ExperimentApiFacadeService);
  private readonly document = inject(DOCUMENT);

  private readonly canvas =
    viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private animationId?: number;

  // Objetos 3D del experimento
  private rightHand!: THREE.Group;
  private leftHand!: THREE.Group;
  private head!: THREE.Group;
  private objects: THREE.Object3D[] = [];

  // Control de tiempo
  private startTime = signal(0);

  protected experimentData$ = this.populateExperimentData$();
  protected experimentData = signal<ExperimentData[]>([]);
  protected isPlaying = signal(false);
  protected currentTime = signal(0);
  protected totalTime = signal(0);
  protected currentFrameIndex = signal(0);
  protected totalFrames = signal(0);

  ngOnInit(): void {
    this.initializeScene();
    this.animate();
  }

  ngOnDestroy(): void {
    if (!this.animationId) return;
    cancelAnimationFrame(this.animationId);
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
    this.currentTime.set(0);
    this.currentFrameIndex.set(0);
    this.updateExperimentState(0);
  }

  protected seek(event: Event): void {
    this.pause();
    const target = event.target as HTMLInputElement;
    this.currentTime.set(parseFloat(target.value));
    this.updateExperimentState(this.currentTime());
  }

  protected nextFrame(): void {
    const experimentData = this.experimentData();
    if (!experimentData) return;

    const currentIndex = this.currentFrameIndex();
    const nextIndex = Math.min(currentIndex + 1, experimentData.length - 1);

    if (nextIndex !== currentIndex) {
      this.currentFrameIndex.set(nextIndex);
      const nextFrame = experimentData[nextIndex];
      const frameTime = parseTimeToMs(nextFrame.time);
      this.currentTime.set(frameTime);
      this.updateExperimentState(frameTime);
    }
  }

  protected previousFrame(): void {
    const experimentData = this.experimentData();
    if (!experimentData) return;

    const currentIndex = this.currentFrameIndex();
    const prevIndex = Math.max(currentIndex - 1, 0);

    if (prevIndex !== currentIndex) {
      this.currentFrameIndex.set(prevIndex);
      const prevFrame = experimentData[prevIndex];
      const frameTime = parseTimeToMs(prevFrame.time);
      this.currentTime.set(frameTime);
      this.updateExperimentState(frameTime);
    }
  }

  private initializeScene(): void {
    // Configurar escena
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf0f0f0);

    // Obtener dimensiones del contenedor
    const container = this.canvas().nativeElement.parentElement!;
    const width = container.clientWidth;
    const height = container.clientHeight || 600; // Altura mínima si no está definida

    const gridHelper = new THREE.GridHelper(200, 20, 0x888888, 0xcccccc);
    this.scene.add(gridHelper);

    const axesHelper = new THREE.AxesHelper(50);
    this.scene.add(axesHelper);

    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.set(40, -30, -10);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas().nativeElement,
      antialias: true,
    });

    // Configurar tamaño y pixel ratio para evitar borrosidad
    this.renderer.setSize(width, height);
    const devicePixelRatio = this.document.defaultView?.devicePixelRatio ?? 1;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    // Luces
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    this.scene.add(directionalLight);

    // Agregar listener para resize
    this.addResizeListener();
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

    // Solo actualizar si tenemos dimensiones válidas
    if (width > 0 && height > 0) {
      // Actualizar cámara
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();

      // Actualizar renderer
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(
        Math.min(this.document.defaultView?.devicePixelRatio ?? 1, 2),
      );
    }
  }

  private createExperimentObjects(): void {
    // Crear representaciones 3D de las manos
    this.rightHand = this.createHand(0xff0000, 'right');
    this.leftHand = this.createHand(0x0000ff, 'left');
    this.head = this.createHead();

    this.scene.add(this.rightHand);
    this.scene.add(this.leftHand);
    this.scene.add(this.head);

    // Crear objetos del experimento
    this.createExperimentalObjects();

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

    console.log('Centro de la escena:', center);
    console.log('Tamaño de la escena:', size);
    console.log('Dimensión máxima:', maxDim);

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

    console.log('Nueva posición de cámara:', this.camera.position);
    console.log('Mirando hacia:', center);
  }

  private createHand(color: number, handType: 'right' | 'left'): THREE.Group {
    const hand = new THREE.Group();
    const experimentData = this.experimentData();
    const initialFrame = experimentData?.at(0);
    if (!initialFrame) return hand;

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

    const { rightHandPos, leftHandPos, rightHandRot, leftHandRot } =
      initialFrame;
    const posData = handType === 'right' ? rightHandPos : leftHandPos;
    const rotData = handType === 'right' ? rightHandRot : leftHandRot;
    if (!posData || !rotData) return hand;

    const { x, y, z } = parseCoords(posData);
    const { p, y: ry, r } = parseCoords(rotData);

    hand.rotation.set(
      THREE.MathUtils.degToRad(p),
      THREE.MathUtils.degToRad(ry),
      THREE.MathUtils.degToRad(r),
    );
    hand.position.set(x, y, z);

    return hand;
  }

  private createHead(): THREE.Group {
    const head = new THREE.Group();
    const initialFrame = this.experimentData()?.at(0);
    const { headPos, headRot } = initialFrame || {};
    if (!headPos || !headRot) return head;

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

    // Aplicar posición y rotación SIN escalado
    const { x, y, z } = parseCoords(headPos);
    const { p, y: ry, r } = parseCoords(headRot);

    head.rotation.set(
      THREE.MathUtils.degToRad(p),
      THREE.MathUtils.degToRad(ry),
      THREE.MathUtils.degToRad(r),
    );
    head.position.set(x, y, z); // NO escalar

    return head;
  }

  private createExperimentalObjects(): void {
    const experimentData = this.experimentData();
    if (!experimentData.length) return;

    // Obtener todas las posiciones únicas donde se colocaron objetos
    const objects = this.extractExperimentObjects(experimentData);
    console.log(`Experimental objects encontrados:`, objects);

    Object.entries(objects).forEach(([name, position], index) => {
      console.log(`Creando objeto ${name} en posición:`, position);
      const object = this.createObject(position, index);
      object.name = name;
      this.objects.push(object);
      this.scene.add(object);
    });
    console.log(
      'Posiciones después de meterlos ',
      this.objects.map(({ position }) => position),
    );
  }

  private extractExperimentObjects(
    experimentData: ExperimentData[],
  ): Record<string, THREE.Vector3> {
    const framesWithObjects = experimentData.filter(
      (frame) => !!frame.rightHandObject || !!frame.leftHandObject,
    );

    const objectsWithFirstPosition = framesWithObjects.reduce(
      (acc, frame) => {
        const object = frame.rightHandObject || frame.leftHandObject;
        if (!object || !!acc[object]) return acc;

        const handPos = this.getActiveHandPosition(frame);
        acc[object] = handPos || new THREE.Vector3(0, 0, 0);
        return acc;
      },
      {} as Record<string, THREE.Vector3>,
    );

    return objectsWithFirstPosition;
  }

  private getActiveHandPosition(frame: ExperimentData): THREE.Vector3 | null {
    const { rightHandObject, rightHandPos, leftHandPos } = frame;
    const positionData = rightHandObject ? rightHandPos : leftHandPos;

    const { x, y, z } = parseCoords(positionData);
    return new THREE.Vector3(x, y, z);
  }

  private getHandPositionRotation(
    hand: 'right' | 'left',
    frame: ExperimentData,
  ): Nullable<{ position: THREE.Vector3; rotation: THREE.Vector3 }> {
    const positionData =
      hand === 'right' ? frame.rightHandPos : frame.leftHandPos;
    const rotationData =
      hand === 'right' ? frame.rightHandRot : frame.leftHandRot;
    if (!positionData) return null;

    const { x, y, z } = parseCoords(positionData);
    const { p, y: ry, r } = parseCoords(rotationData);

    return {
      position: new THREE.Vector3(x, y, z),
      rotation: new THREE.Vector3(
        THREE.MathUtils.degToRad(p),
        THREE.MathUtils.degToRad(ry),
        THREE.MathUtils.degToRad(r),
      ),
    };
  }

  private createObject(position: THREE.Vector3, index: number): THREE.Mesh {
    // Objetos de tamaño realista (5-10cm)
    const objectGeometry = new THREE.BoxGeometry(8, 8, 8); // 8cm x 8cm x 8cm

    const colors = [0x00ff00, 0xff0000, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
    const color = colors[index % colors.length];

    const objectMaterial = new THREE.MeshLambertMaterial({ color });
    const object = new THREE.Mesh(objectGeometry, objectMaterial);

    // NO escalar posición - usar coordenadas reales
    object.position.copy(position);

    object.userData = {
      objectIndex: index,
      originalPosition: position.clone(),
    };

    return object;
  }

  private updateExperimentState(time: number): void {
    const currentFrame = this.findFrameAtTime(time);
    if (!currentFrame) return;

    const { rightHandPos, leftHandPos, headPos } = currentFrame;
    const { rightHandRot, leftHandRot, headRot } = currentFrame;
    // Actualizar posiciones de manos
    this.updateHandPosition(this.rightHand, rightHandPos, rightHandRot);
    console.log('right hand position', this.rightHand.position);
    this.updateHandPosition(this.leftHand, leftHandPos, leftHandRot);

    // Actualizar posición de cabeza
    this.updateHeadPosition(headPos, headRot);

    // Actualizar objetos manipulados
    this.updateObjectInteractions(currentFrame);
    console.log(
      'object positions:',
      this.objects.map(({ position }) => position),
    );
  }

  private findFrameAtTime(time: number): Nullable<ExperimentData> {
    const experimentData = this.experimentData();
    if (!experimentData.length) return null;

    const closestFrame =
      experimentData.find((frame) => {
        const frameTime = parseTimeToMs(frame.time);
        return Math.abs(frameTime - time) < 150;
      }) ?? null;
    if (!closestFrame) return null;

    const index = experimentData.indexOf(closestFrame);
    this.currentFrameIndex.set(index);
    return closestFrame;
  }

  private updateHandPosition(
    hand: THREE.Group,
    positionData: string,
    rotationData: string,
  ): void {
    const { x, y, z } = parseCoords(positionData);
    const { p, y: ry, r } = parseCoords(rotationData);
    hand.rotation.set(
      THREE.MathUtils.degToRad(p),
      THREE.MathUtils.degToRad(ry),
      THREE.MathUtils.degToRad(r),
    );
    hand.position.set(x, y, z);
  }

  private updateHeadPosition(positionData: string, rotationData: string): void {
    const { x, y, z } = parseCoords(positionData);
    const { p, y: ry, r } = parseCoords(rotationData);
    this.head.rotation.set(
      THREE.MathUtils.degToRad(p),
      THREE.MathUtils.degToRad(ry),
      THREE.MathUtils.degToRad(r),
    );
    this.head.position.set(x, y, z);
  }

  private updateObjectInteractions(frame: ExperimentData): void {
    const rightHandObject = frame.rightHandObject;
    const leftHandObject = frame.leftHandObject;
    const rightHandPosition = this.getHandPositionRotation('right', frame);
    const leftHandPosition = this.getHandPositionRotation('left', frame);

    this.updateObjectPosition(rightHandObject, rightHandPosition);
    this.updateObjectPosition(leftHandObject, leftHandPosition);
  }

  private updateObjectPosition(
    handObject: Nullable<string>,
    positionRotation: Nullable<{
      position: THREE.Vector3;
      rotation: THREE.Vector3;
    }>,
  ): void {
    if (!handObject || !positionRotation) return;

    // Buscar el objeto en la escena
    const object = this.objects.find(({ name }) => name === handObject);
    if (!object) return;

    // Actualizar posición del objeto
    const { position, rotation } = positionRotation;
    object.rotation.set(rotation.x, rotation.y, rotation.z);
    object.position.copy(position);
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());

    if (this.isPlaying()) {
      const currentTime = Date.now() - this.startTime();
      if (currentTime > this.totalTime()) return;

      this.currentTime.set(currentTime);
      this.updateExperimentState(this.currentTime());
    }

    this.renderer.render(this.scene, this.camera);
  }

  private populateExperimentData$(): Observable<Nullable<ExperimentData[]>> {
    const selectedExperiment =
      this.appStateService.getValue('selectedExperiment')();
    if (!selectedExperiment) return of(null);

    return this.experimentApiService.getExperimentData(selectedExperiment).pipe(
      takeUntilDestroyed(),
      tap((experiment) => this.experimentData.set(experiment)),
      tap((experimentData) => {
        if (!experimentData.length) return;
        const totalTime = parseTimeToMs(experimentData.at(-1)?.time ?? '');
        this.totalTime.set(totalTime);
        this.totalFrames.set(experimentData.length);
        this.createExperimentObjects();
      }),
    );
  }
}
