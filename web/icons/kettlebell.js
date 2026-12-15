import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.47 20.38h7.06A6.75 6.75 0 1 0 8.47 20.38z'/><path d='M7.75 9.63V7.88a4.25 4.25 0 0 1 8.5 0v1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.47 20.38h7.06A6.75 6.75 0 1 0 8.47 20.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 9.63V7.88a4.25 4.25 0 0 1 8.5 0v1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.47 20.38h7.06A6.75 6.75 0 1 0 8.47 20.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.47 20.38h7.06A6.75 6.75 0 1 0 8.47 20.38z'/><path d='M7.75 9.63V7.88a4.25 4.25 0 0 1 8.5 0v1.75'/></g>"};

register('kettlebell', drawings);

export default drawings;
