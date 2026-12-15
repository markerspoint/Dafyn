import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='6.61' height='15.5' rx='3.19'/><rect x='13.14' y='4.25' width='6.61' height='15.5' rx='3.19'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='7.68' height='18' rx='3.7'/><rect x='13.32' y='3' width='7.68' height='18' rx='3.7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='6.61' height='15.5' rx='3.19'/><rect x='13.14' y='4.25' width='6.61' height='15.5' rx='3.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='6.61' height='15.5' rx='3.19'/><rect x='13.14' y='4.25' width='6.61' height='15.5' rx='3.19'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='7.68' height='18' rx='3.7'/><rect x='13.32' y='3' width='7.68' height='18' rx='3.7'/></g>"};

register('layout-split', drawings);

export default drawings;
