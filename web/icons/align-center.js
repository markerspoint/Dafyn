import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5H20M7.5 9.75H16.5M4 14.25H20M8.5 19H15.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4.25' width='16' height='1.5' rx='0.75'/><rect x='7.5' y='9.0' width='9.0' height='1.5' rx='0.75'/><rect x='4' y='13.5' width='16' height='1.5' rx='0.75'/><rect x='8.5' y='18.25' width='7.0' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='4.25' width='16' height='1.5' rx='0.75'/><rect x='7.5' y='9.0' width='9.0' height='1.5' rx='0.75'/><rect x='4' y='13.5' width='16' height='1.5' rx='0.75'/><rect x='8.5' y='18.25' width='7.0' height='1.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5H20M7.5 9.75H16.5M4 14.25H20M8.5 19H15.5'/></g>"};

register('align-center', drawings);

export default drawings;
