import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><path d='M13.25 8v2.75H16M13.5 10.5 16.75 7.25M10.75 16v-2.75H8M10.5 13.5 7.25 16.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 8v2.75H16M13.5 10.5 16.75 7.25M10.75 16v-2.75H8M10.5 13.5 7.25 16.75' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><path d='M13.25 8v2.75H16M13.5 10.5 16.75 7.25M10.75 16v-2.75H8M10.5 13.5 7.25 16.75'/></g>"};

register('fullscreen-exit', drawings);

export default drawings;
