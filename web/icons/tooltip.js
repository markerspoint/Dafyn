import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 4h9a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-2L12 19.25 9.5 16h-2a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z'/><path d='M8.5 10h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 10h7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 4h9a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-2L12 19.25 9.5 16h-2a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M7.5 4h9a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-2L12 19.25 9.5 16h-2a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 4h9a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-2L12 19.25 9.5 16h-2a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z'/><path d='M8.5 10h7'/></g>"};

register('tooltip', drawings);

export default drawings;
