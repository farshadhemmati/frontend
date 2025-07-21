import { computed, Injectable, Signal, signal } from '@angular/core';
import { ExperimentInfo } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';

interface AppState {
  selectedExperiment: Nullable<ExperimentInfo['id']>;
}

const initialState: AppState = {
  selectedExperiment: null,
};

@Injectable({
  providedIn: 'root',
})
export class AppStateService {
  private state = signal({} as AppState);

  constructor() {
    this.state.set(initialState);
  }

  getValue<K extends keyof AppState>(key: K): Signal<AppState[K]> {
    return computed(() => this.state()[key]);
  }
  setValue<K extends keyof AppState>(key: K, value: AppState[K]): void {
    this.state.set({ ...this.state(), [key]: value });
  }

  updateValue<K extends keyof AppState>(
    key: K,
    updateFn: (prevValue: AppState[K]) => AppState[K],
  ): void {
    this.state.set({ ...this.state(), [key]: updateFn(this.state()[key]) });
  }

  resetState(): void {
    this.state.set(initialState);
  }
}
