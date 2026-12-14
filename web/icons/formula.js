import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M10.75 7.25h-.25a2 2 0 0 0-2 2v7.5M7 11.25h3.25M12.75 11.25l4 5.25M16.75 11.25l-4 5.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 7.25h-.25a2 2 0 0 0-2 2v7.5M7 11.25h3.25M12.75 11.25l4 5.25M16.75 11.25l-4 5.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M10.75 7.25h-.25a2 2 0 0 0-2 2v7.5M7 11.25h3.25M12.75 11.25l4 5.25M16.75 11.25l-4 5.25'/></g>"};

register('formula', drawings);

export default drawings;
