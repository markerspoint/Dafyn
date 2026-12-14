import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5h7M10 3.5V9.14A6.25 6.25 0 1 0 14 9.14V3.5'/><path d='M6.25 14.75h11.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 14.75h8.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5V9.14A6.25 6.25 0 1 0 14 9.14V3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M10 3.5V9.14A6.25 6.25 0 1 0 14 9.14V3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5h7M10 3.5V9.14A6.25 6.25 0 1 0 14 9.14V3.5'/><path d='M6.25 14.75h11.5'/></g>"};

register('flask-round', drawings);

export default drawings;
