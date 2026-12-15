import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.75' y='4' width='16.5' height='3' rx='1.5'/><rect x='6.75' y='10.5' width='10.5' height='3' rx='1.5'/><rect x='9.75' y='17' width='4.5' height='3' rx='1.5'/></g>"};

register('chart-funnel', drawings);

export default drawings;
