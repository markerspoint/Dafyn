import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.67' y='4.71' width='8.66' height='14.59' rx='2.74'/><path d='M4.25 7.44v9.12M19.75 7.44v9.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.67' y='4.71' width='8.66' height='14.59' rx='2.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.44v9.12M19.75 7.44v9.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.67' y='4.71' width='8.66' height='14.59' rx='2.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.67' y='4.71' width='8.66' height='14.59' rx='2.74'/><path d='M4.25 7.44v9.12M19.75 7.44v9.12'/></g>"};

register('carousel', drawings);

export default drawings;
