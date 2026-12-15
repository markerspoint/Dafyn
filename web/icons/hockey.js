import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18 3.25 10.5 16.75'/><rect x='3' y='16.75' width='8.5' height='3.75' rx='1.875'/><rect x='15.5' y='16.75' width='5.5' height='3.75' rx='1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='16.75' width='8.5' height='3.75' rx='1.875'/><rect x='15.5' y='16.75' width='5.5' height='3.75' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18 3.25 10.5 16.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='16.75' width='8.5' height='3.75' rx='1.875'/><rect x='15.5' y='16.75' width='5.5' height='3.75' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18 3.25 10.5 16.75'/><rect x='3' y='16.75' width='8.5' height='3.75' rx='1.875'/><rect x='15.5' y='16.75' width='5.5' height='3.75' rx='1.75'/></g>"};

register('hockey', drawings);

export default drawings;
