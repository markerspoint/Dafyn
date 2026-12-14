import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.25' height='17' rx='3.5'/><rect x='13.25' y='3.5' width='7.25' height='17' rx='3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.25' height='17' rx='3.5'/><rect x='13.25' y='3.5' width='7.25' height='17' rx='3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.5' y='3.5' width='7.25' height='17' rx='3.5'/><rect x='13.25' y='3.5' width='7.25' height='17' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7.25' height='17' rx='3.5'/><rect x='13.25' y='3.5' width='7.25' height='17' rx='3.5'/></g>"};

register('layout-split', drawings);

export default drawings;
