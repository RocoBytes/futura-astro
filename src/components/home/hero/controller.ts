import { canRunScene, PHONE_MAX, type SceneEnv } from './eligibility.ts';
import type { SceneHandle } from './scene.ts';

function supportsWebGL(): boolean {
  const context = document.createElement('canvas').getContext('webgl2');
  // Browsers limit how many contexts can be alive
  context?.getExtension('WEBGL_lose_context')?.loseContext();
  return context !== null;
}

function readEnv(reducedMotion: boolean): SceneEnv {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return {
    width: window.innerWidth,
    reducedMotion,
    saveData: connection?.saveData === true,
    get webgl() {
      return supportsWebGL();
    },
  };
}

/** Runs once the page has loaded and the browser has nothing more urgent to do. */
function whenIdle(task: () => void) {
  const schedule = () => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(task, { timeout: 2000 });
    else setTimeout(task, 200); // Safari
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
}

/** Loads the 3D scene when the device allows it, and connects it to the service selector. */
export function initHero(hero: HTMLElement): void {
  const canvas = hero.querySelector<HTMLCanvasElement>('.fx-stage canvas')!;
  const toggle = hero.querySelector<HTMLButtonElement>('[data-toggle]')!;
  const shapes = [...hero.querySelectorAll<HTMLButtonElement>('[data-shape]')];
  const wide = window.matchMedia(`(min-width: ${PHONE_MAX + 1}px)`);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let scene: SceneHandle | null = null;
  let loading = false;
  let lost = false; // a canvas cannot start a scene until its context is back
  let playing = true;
  let current = Number(hero.dataset.start);

  function show(index: number) {
    current = index;
    shapes.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  function setPlaying(next: boolean) {
    playing = next;
    hero.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', playing ? 'Pausar la secuencia' : 'Reanudar la secuencia');
    scene?.setPlaying(playing);
  }

  function stop() {
    scene?.dispose();
    scene = null;
    delete hero.dataset.scene;
  }

  async function update() {
    if (!canRunScene(readEnv(reduced.matches))) return stop();
    if (scene || loading || lost) return;
    loading = true;
    try {
      const { createScene } = await import('./scene.ts');
      // The window may have changed during the download
      if (!wide.matches || reduced.matches) return;
      scene = createScene({
        canvas,
        host: hero,
        start: current,
        onFirstFrame: () => (hero.dataset.scene = 'live'),
        onAdvance: show,
        onLost: () => {
          lost = true;
          stop();
        },
      });
      setPlaying(playing);
    } catch {
      // The static image stays: the scene is an enhancement
    } finally {
      loading = false;
    }
  }

  shapes.forEach((button, index) =>
    button.addEventListener('click', () => {
      setPlaying(false);
      show(index);
      scene?.goTo(index);
    }),
  );
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false;
    update();
  });
  toggle.addEventListener('click', () => setPlaying(!playing));

  whenIdle(() => {
    update();
    wide.addEventListener('change', update);
    reduced.addEventListener('change', update);
  });
}
