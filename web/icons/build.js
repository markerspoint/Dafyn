import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='12.75' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='7.75' y='3.5' width='8.5' height='7.5' rx='2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='12.75' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='7.75' y='3.5' width='8.5' height='7.5' rx='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='12.75' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='7.75' y='3.5' width='8.5' height='7.5' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='12.75' y='13' width='8.25' height='7.5' rx='2.5'/><rect x='7.75' y='3.5' width='8.5' height='7.5' rx='2.5'/></g>"};

register('build', drawings);

export default drawings;
