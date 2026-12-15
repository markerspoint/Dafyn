import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 9v6a2 2 0 0 0 4 0V7a4 4 0 0 0-8 0v8a6 6 0 0 0 12 0V8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 9v6a2 2 0 0 0 4 0V7a4 4 0 0 0-8 0v8a6 6 0 0 0 12 0V8' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 9v6a2 2 0 0 0 4 0V7a4 4 0 0 0-8 0v8a6 6 0 0 0 12 0V8' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 9v6a2 2 0 0 0 4 0V7a4 4 0 0 0-8 0v8a6 6 0 0 0 12 0V8'/></g>"};

register('paperclip', drawings);

export default drawings;
