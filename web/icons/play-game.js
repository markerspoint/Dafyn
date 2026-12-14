import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M10.1 8.3l5.2 3.1a.7.7 0 0 1 0 1.2l-5.2 3.1a.7.7 0 0 1-1.05-.6V8.9a.7.7 0 0 1 1.05-.6z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.1 8.3l5.2 3.1a.7.7 0 0 1 0 1.2l-5.2 3.1a.7.7 0 0 1-1.05-.6V8.9a.7.7 0 0 1 1.05-.6z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M10.1 8.3l5.2 3.1a.7.7 0 0 1 0 1.2l-5.2 3.1a.7.7 0 0 1-1.05-.6V8.9a.7.7 0 0 1 1.05-.6z'/></g>"};

register('play-game', drawings);

export default drawings;
