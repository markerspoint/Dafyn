import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g>"};

register('comment', drawings);

export default drawings;
