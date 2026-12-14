import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/><path d='M8.25 10.25V8.25h2M13.75 8.25h2v2M15.75 13.75v2h-2M10.25 15.75h-2v-2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 10.25V8.25h2M13.75 8.25h2v2M15.75 13.75v2h-2M10.25 15.75h-2v-2' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='18' rx='4.5'/><path d='M8.25 10.25V8.25h2M13.75 8.25h2v2M15.75 13.75v2h-2M10.25 15.75h-2v-2'/></g>"};

register('margin', drawings);

export default drawings;
