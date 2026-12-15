import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/><path d='M9.45 15.42L19.95 15.42L19.95 4.42'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.45 15.42L19.95 15.42L19.95 4.42'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.41 14.87Q3.7 15.42 4.41 15.97L8.74 19.37Q9.45 19.92 9.45 19.02L9.45 11.82Q9.45 10.92 8.74 11.47Z'/><path d='M9.45 15.42L19.95 15.42L19.95 4.42'/></g>"};

register('corner-down-left', drawings);

export default drawings;
