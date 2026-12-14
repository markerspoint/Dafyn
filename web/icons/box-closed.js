import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.5' width='17' height='16' rx='3.5'/><path d='M10 4.5v5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-5'/><path d='M7.25 16.75h3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4.5v5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-5z' stroke-width='1.6' fill='black'/><path d='M7.25 16.75h3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.5' width='17' height='16' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='4.5' width='17' height='16' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.5' width='17' height='16' rx='3.5'/><path d='M10 4.5v5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-5'/><path d='M7.25 16.75h3.5'/></g>"};

register('box-closed', drawings);

export default drawings;
