import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='4.5' width='18' height='15' rx='4.5'/><path d='M7 12l1.75 1.75L12 10.5'/><path d='M14.75 10.5h2.25M14.75 13.75h2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 12l1.75 1.75L12 10.5' stroke-width='2.2'/><path d='M14.75 10.5h2.25M14.75 13.75h2.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='4.5' width='18' height='15' rx='4.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3' y='4.5' width='18' height='15' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='4.5' width='18' height='15' rx='4.5'/><path d='M7 12l1.75 1.75L12 10.5'/><path d='M14.75 10.5h2.25M14.75 13.75h2.25'/></g>"};

register('task', drawings);

export default drawings;
