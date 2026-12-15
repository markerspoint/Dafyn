import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5H20M11.5 9.75H20M11.5 14.25H20M4 19H20'/><path d='M7.75 9 4.5 12l3.25 3z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4.25' width='16' height='1.5' rx='0.75'/><rect x='11.5' y='9.0' width='8.5' height='1.5' rx='0.75'/><rect x='11.5' y='13.5' width='8.5' height='1.5' rx='0.75'/><rect x='4' y='18.25' width='16' height='1.5' rx='0.75'/><path d='M7.75 9 4.5 12l3.25 3z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='4.25' width='16' height='1.5' rx='0.75'/><rect x='11.5' y='9.0' width='8.5' height='1.5' rx='0.75'/><rect x='11.5' y='13.5' width='8.5' height='1.5' rx='0.75'/><rect x='4' y='18.25' width='16' height='1.5' rx='0.75'/><path d='M7.75 9 4.5 12l3.25 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5H20M11.5 9.75H20M11.5 14.25H20M4 19H20'/><path d='M7.75 9 4.5 12l3.25 3z'/></g>"};

register('outdent', drawings);

export default drawings;
