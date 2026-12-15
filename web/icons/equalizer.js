import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='11' width='3' height='9.5' rx='1.5'/><rect x='10.5' y='3.5' width='3' height='17' rx='1.5'/><rect x='17.5' y='7.5' width='3' height='13' rx='1.5'/></g>"};

register('equalizer', drawings);

export default drawings;
