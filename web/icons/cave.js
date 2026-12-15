import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5C2.5 11 6.5 4 12 4s9.5 7 9.5 16.5z'/><path d='M8 20.5V16a4 4 0 0 1 8 0v4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 20.5V16a4 4 0 0 1 8 0v4.5z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5C2.5 11 6.5 4 12 4s9.5 7 9.5 16.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 20.5C2.5 11 6.5 4 12 4s9.5 7 9.5 16.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 20.5C2.5 11 6.5 4 12 4s9.5 7 9.5 16.5z'/><path d='M8 20.5V16a4 4 0 0 1 8 0v4.5'/></g>"};

register('cave', drawings);

export default drawings;
