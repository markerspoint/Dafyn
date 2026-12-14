import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.25v9.5M9 7.25v9.5M18.5 7.25v9.5'/><rect x='12.5' y='7.25' width='2' height='9.5' rx='.25' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.25v9.5M9 7.25v9.5M18.5 7.25v9.5'/><rect x='12.5' y='7.25' width='2' height='9.5' rx='.25' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4' width='19' height='16' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.5' y='4' width='19' height='16' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.25v9.5M9 7.25v9.5M18.5 7.25v9.5'/><rect x='12.5' y='7.25' width='2' height='9.5' rx='.25' fill='currentColor'/></g>"};

register('barcode', drawings);

export default drawings;
