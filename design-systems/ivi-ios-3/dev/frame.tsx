import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { components, screens } from './registry';

// why: Atonce previews with the root styles.css plus tailwind.css compiled live when it exists
import.meta.glob(['../styles.css', '../tailwind.css'], { eager: true });

const params = new URLSearchParams(window.location.search);
const componentName = params.get('component');
const screenPath = params.get('screen');
const Content = componentName
    ? components.find((entry) => entry.name === componentName)?.Preview
    : screens.find((entry) => entry.path === screenPath)?.Screen;

// why: mirrors __atonceApplyTheme in base-backend's inspector_runtime.js, which sets data-theme, the
// dark class and color-scheme from the theme's colorScheme
const dark = params.get('colorScheme') === 'dark';
document.documentElement.dataset.theme = params.get('theme') ?? '';
document.documentElement.classList.toggle('dark', dark);
document.documentElement.style.setProperty('color-scheme', dark ? 'dark' : 'light');
document.documentElement.dataset.appearance = params.get('appearance') ?? '';

const container = document.getElementById('root');

if (!container) throw new Error('#root not found');

createRoot(container).render(<StrictMode>{Content ? <Content /> : null}</StrictMode>);
