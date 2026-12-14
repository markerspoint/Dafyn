import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3.5' width='15' height='17' rx='3.5'/><path d='M9.5 7.25v5.5M14.5 7.25v5.5M9.5 10h5'/><path d='M10.5 20.5v-3.25h3v3.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 7.25v5.5M14.5 7.25v5.5M9.5 10h5'/><path d='M10.5 20.5v-3.25h3v3.25z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3.5' width='15' height='17' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='3.5' width='15' height='17' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3.5' width='15' height='17' rx='3.5'/><path d='M9.5 7.25v5.5M14.5 7.25v5.5M9.5 10h5'/><path d='M10.5 20.5v-3.25h3v3.25'/></g>"};

register('hotel', drawings);

export default drawings;
