import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.41l8 9.5M12 9.41l-8 9.5'/><path d='M15.75 7.16a2.1 2.1 0 0 1 4.2 0.05c0 0.75 -0.4 1.3 -0.95 1.85L15.75 12.16h4.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.41l8 9.5M12 9.41l-8 9.5' fill='none' stroke-width='3'/><path d='M15.75 7.16a2.1 2.1 0 0 1 4.2 0.05c0 0.75 -0.4 1.3 -0.95 1.85L15.75 12.16h4.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 9.41l8 9.5M12 9.41l-8 9.5' fill='none' stroke-width='3'/><path d='M15.75 7.16a2.1 2.1 0 0 1 4.2 0.05c0 0.75 -0.4 1.3 -0.95 1.85L15.75 12.16h4.25' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 9.41l8 9.5M12 9.41l-8 9.5'/><path d='M15.75 7.16a2.1 2.1 0 0 1 4.2 0.05c0 0.75 -0.4 1.3 -0.95 1.85L15.75 12.16h4.25'/></g>"};

register('superscript', drawings);

export default drawings;
