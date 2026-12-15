import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.85 3.41h8.59M5.56 20.59h8.59M14.95 3.41l-5.9 17.18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4h8M6 20h8M14.75 4l-5.5 16' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.85 3.41h8.59M5.56 20.59h8.59M14.95 3.41l-5.9 17.18' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.85 3.41h8.59M5.56 20.59h8.59M14.95 3.41l-5.9 17.18'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4h8M6 20h8M14.75 4l-5.5 16' fill='none' stroke-width='3'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4h8M6 20h8M14.75 4l-5.5 16' fill='none' stroke-width='3'/></g>"};

register('italic', drawings);

export default drawings;
