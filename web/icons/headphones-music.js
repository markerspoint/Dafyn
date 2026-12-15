import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/><path d='M3.5 15.5V12a8.5 8.5 0 0 1 17 0v3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.5V12a8.5 8.5 0 0 1 17 0v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12.5' width='5' height='8' rx='2.25'/><rect x='15.5' y='12.5' width='5' height='8' rx='2.25'/><path d='M3.5 15.5V12a8.5 8.5 0 0 1 17 0v3.5'/></g>"};

register('headphones-music', drawings);

export default drawings;
