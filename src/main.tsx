import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';
import './index.css';
import App from './App';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

const root = createRoot(container);
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Dev-only Font Lab (src/dev/font-lab). To remove it, delete that folder and this `if`, keeping root.render(app).
if (import.meta.env.DEV) {
  import('./dev/font-lab').then(
    ({ mountFontLab }) => mountFontLab(root, app),
    () => root.render(app),
  );
} else {
  root.render(app);
}
