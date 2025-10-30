import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App.tsx';
import './index.css';
import favicon from './assets/icon.png';

// Ensure icons are set from bundled asset (reliable for Vite build)
const ensureIcons = () => {
  // Multiple common sizes for better rendering across UIs
  const sizes = ['16x16', '32x32', '48x48', '64x64', '96x96', '192x192'];
  sizes.forEach(sz => {
    let link = document.querySelector(`link[rel='icon'][sizes='${sz}']`) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.sizes = sz;
      link.type = 'image/png';
      document.head.appendChild(link);
    }
    link.href = favicon;
  });

  // "shortcut icon" for legacy support
  let shortcut = document.querySelector("link[rel='shortcut icon']") as HTMLLinkElement | null;
  if (!shortcut) {
    shortcut = document.createElement('link');
    shortcut.rel = 'shortcut icon';
    document.head.appendChild(shortcut);
  }
  shortcut.type = 'image/png';
  shortcut.href = favicon;

  // Apple touch icon (used when adding to home screen on iOS)
  let appleIcon = document.querySelector("link[rel='apple-touch-icon']") as HTMLLinkElement | null;
  if (!appleIcon) {
    appleIcon = document.createElement('link');
    appleIcon.rel = 'apple-touch-icon';
    appleIcon.sizes = '180x180';
    document.head.appendChild(appleIcon);
  }
  appleIcon.href = favicon;
};

ensureIcons();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
