import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='4' width='3.5' height='16' rx='1.75'/><rect x='10.25' y='4' width='3.5' height='16' rx='1.75'/><rect x='16.5' y='4' width='3.5' height='16' rx='1.75'/></g>"};

register('columns', drawings);

export default drawings;
