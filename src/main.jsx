import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import '@fontsource/raleway/600.css';
import '@fontsource/raleway/800.css';
import '@fontsource/nunito-sans/400.css';
import '@fontsource/nunito-sans/700.css';
import '@fontsource/sacramento/400.css';
import '@fontsource/fira-code/400.css';
import './styles.css';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

// The built page is prerendered, so hydrate it. `npm run dev` starts empty and renders normally.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
