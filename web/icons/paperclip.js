import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.11 9.17v5.67a1.89 1.89 0 0 0 3.78 0V7.28a3.78 3.78 0 0 0 -7.56 0v7.56a5.67 5.67 0 0 0 11.33 0V8.22'/></g>"};

register('paperclip', drawings);

export default drawings;
