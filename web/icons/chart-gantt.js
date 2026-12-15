import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4.5' width='8' height='3' rx='1.5'/><rect x='8.25' y='10.5' width='8' height='3' rx='1.5'/><rect x='12.25' y='16.5' width='8' height='3' rx='1.5'/></g>"};

register('chart-gantt', drawings);

export default drawings;
