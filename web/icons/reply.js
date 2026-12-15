import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 9.29Q3.25 8.75 3.97 8.21L8.53 4.79Q9.25 4.25 9.25 5.15L9.25 12.35Q9.25 13.25 8.53 12.71Z'/><path d='M9.25 8.75C13.75 8.75 20.5 10.75 20.5 20'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 9.29Q3.25 8.75 3.97 8.21L8.53 4.79Q9.25 4.25 9.25 5.15L9.25 12.35Q9.25 13.25 8.53 12.71Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 8.75C13.75 8.75 20.5 10.75 20.5 20'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.97 9.29Q3.25 8.75 3.97 8.21L8.53 4.79Q9.25 4.25 9.25 5.15L9.25 12.35Q9.25 13.25 8.53 12.71Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 9.29Q3.25 8.75 3.97 8.21L8.53 4.79Q9.25 4.25 9.25 5.15L9.25 12.35Q9.25 13.25 8.53 12.71Z'/><path d='M9.25 8.75C13.75 8.75 20.5 10.75 20.5 20'/></g>"};

register('reply', drawings);

export default drawings;
