import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 4.95l11.85 4.18a0.97 0.97 0 0 1 0 1.85L6.95 15.15z'/><path d='M6.95 3.5v17M4.52 20.5h4.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 4.95l11.85 4.18a0.97 0.97 0 0 1 0 1.85L6.95 15.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 3.5v17M4.52 20.5h4.86'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.95 4.95l11.85 4.18a0.97 0.97 0 0 1 0 1.85L6.95 15.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.95 4.95l11.85 4.18a0.97 0.97 0 0 1 0 1.85L6.95 15.15z'/><path d='M6.95 3.5v17M4.52 20.5h4.86'/></g>"};

register('flag-travel', drawings);

export default drawings;
