import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 4.5 20.5 8 15 11.5z'/><path d='M9 12.5 3.5 16 9 19.5z'/><path d='M3.5 8h11.5M20.5 16H9'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 4.5 20.5 8 15 11.5z'/><path d='M9 12.5 3.5 16 9 19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8h11.5M20.5 16H9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15 4.5 20.5 8 15 11.5z'/><path d='M9 12.5 3.5 16 9 19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 4.5 20.5 8 15 11.5z'/><path d='M9 12.5 3.5 16 9 19.5z'/><path d='M3.5 8h11.5M20.5 16H9'/></g>"};

register('transfer', drawings);

export default drawings;
