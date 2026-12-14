import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.75' width='19' height='14.5' rx='4.5'/><path d='M6.5 10 8.25 8.5v7M12 10.25a2.25 2.25 0 0 1 4.5 0c0 2-4.5 2.75-4.5 5.25h4.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 10 8.25 8.5v7M12 10.25a2.25 2.25 0 0 1 4.5 0c0 2-4.5 2.75-4.5 5.25h4.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.75' width='19' height='14.5' rx='4.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.5' y='4.75' width='19' height='14.5' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.75' width='19' height='14.5' rx='4.5'/><path d='M6.5 10 8.25 8.5v7M12 10.25a2.25 2.25 0 0 1 4.5 0c0 2-4.5 2.75-4.5 5.25h4.75'/></g>"};

register('numbers', drawings);

export default drawings;
