import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.75' width='15' height='18.5' rx='4'/><path d='M8.5 16.5v-9h2.75a2.25 2.25 0 0 1 0 4.5H8.5M10.75 12l5 5M15.75 12.5l-4.25 4.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 16.5v-9h2.75a2.25 2.25 0 0 1 0 4.5H8.5M10.75 12l5 5M15.75 12.5l-4.25 4.25' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.75' width='15' height='18.5' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='2.75' width='15' height='18.5' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.75' width='15' height='18.5' rx='4'/><path d='M8.5 16.5v-9h2.75a2.25 2.25 0 0 1 0 4.5H8.5M10.75 12l5 5M15.75 12.5l-4.25 4.25'/></g>"};

register('prescription', drawings);

export default drawings;
