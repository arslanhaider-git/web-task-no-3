import heroWorkspaceImg from '../assets/images/novalearn_hero_workspace_1796798221875.webp';
import courseStudioImg from '../assets/images/novalearn_course_studio_1796798222332.webp';
import aboutTeamImg from '../assets/images/novalearn_about_team_1796798222006.webp';

export const loadAbout = () => import('../pages/learning/About');
export const loadContact = () => import('../pages/learning/Contact');
export const loadLogin = () => import('../pages/learning/Login');
export const loadRegister = () => import('../pages/learning/Register');

const decodedImages = new Map<string, HTMLImageElement>();
let warmed = false;

function preloadImage(src: string) {
  if (decodedImages.has(src) || typeof Image === 'undefined') return;
  const img = new Image();
  img.decoding = 'sync';
  img.src = src;
  decodedImages.set(src, img);
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {
      // Ignore decode errors for aborted loads
    });
  }
}

export function prefetchRoute(path: string) {
  switch (path) {
    case '/about':
      void loadAbout();
      preloadImage(aboutTeamImg);
      break;
    case '/contact':
      void loadContact();
      break;
    case '/login':
    case '/signin':
      void loadLogin();
      break;
    case '/register':
    case '/signup':
      void loadRegister();
      break;
    case '/':
      preloadImage(heroWorkspaceImg);
      preloadImage(courseStudioImg);
      break;
    default:
      break;
  }
}

export function warmAssets() {
  if (warmed || typeof window === 'undefined') return;
  warmed = true;

  const runWarmup = () => {
    preloadImage(heroWorkspaceImg);
    preloadImage(courseStudioImg);
    preloadImage(aboutTeamImg);
    void loadAbout();
    void loadContact();
    void loadLogin();
    void loadRegister();
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(runWarmup, { timeout: 1200 });
  } else {
    setTimeout(runWarmup, 200);
  }
}
