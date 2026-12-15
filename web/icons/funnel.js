import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='18' height='3.5' rx='1.75'/><rect x='6' y='10.25' width='12' height='3.5' rx='1.75'/><rect x='9' y='17' width='6' height='3.5' rx='1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='18' height='3.5' rx='1.75'/><rect x='6' y='10.25' width='12' height='3.5' rx='1.75'/><rect x='9' y='17' width='6' height='3.5' rx='1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3.5' width='18' height='3.5' rx='1.75'/><rect x='6' y='10.25' width='12' height='3.5' rx='1.75'/><rect x='9' y='17' width='6' height='3.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3.5' width='18' height='3.5' rx='1.75'/><rect x='6' y='10.25' width='12' height='3.5' rx='1.75'/><rect x='9' y='17' width='6' height='3.5' rx='1.75'/></g>"};

register('funnel', drawings);

export default drawings;
