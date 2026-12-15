import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/><path d='M9.45 8.58L19.95 8.58L19.95 19.58'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 8.58L19.95 8.58L19.95 19.58'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 9.13Q3.7 8.58 4.41 8.03L8.74 4.63Q9.45 4.08 9.45 4.98L9.45 12.18Q9.45 13.08 8.74 12.53Z'/><path d='M9.45 8.58L19.95 8.58L19.95 19.58'/></g>"};

register('corner-up-left', drawings);

export default drawings;
