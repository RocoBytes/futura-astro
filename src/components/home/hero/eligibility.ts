export interface SceneEnv {
  width: number;
  reducedMotion: boolean;
  saveData: boolean;
  webgl: boolean;
}

/** Widest viewport that gets the phone layout, which never runs the scene. */
export const PHONE_MAX = 820;

export function canRunScene(env: SceneEnv): boolean {
  // webgl goes last: reading it may create a context
  return env.width > PHONE_MAX && !env.reducedMotion && !env.saveData && env.webgl;
}
