import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/><path d='M3 19.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 19.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c-1.79 2.14 -5 5.36 -5 8.39a5 5 0 0 0 10 0c0 -3.04 -3.21 -6.25 -5 -8.39z'/><path d='M3 19.5c1.5-1.33 3-1.33 4.5 0s3 1.33 4.5 0 3-1.33 4.5 0 3 1.33 4.5 0'/></g>"};

register('water', drawings);

export default drawings;
