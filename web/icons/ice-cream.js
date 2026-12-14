import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10.5a6.5 6.5 0 0 1 13 0z'/><path d='M6.75 10.5l4.35 9.8a1 1 0 0 0 1.8 0l4.35-9.8z'/><path d='M10 14.25h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 10.5h15' stroke-width='1.6'/><path d='M9.5 14.25h5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10.5a6.5 6.5 0 0 1 13 0z'/><path d='M6.75 10.5l4.35 9.8a1 1 0 0 0 1.8 0l4.35-9.8z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M5.5 10.5a6.5 6.5 0 0 1 13 0z'/><path d='M6.75 10.5l4.35 9.8a1 1 0 0 0 1.8 0l4.35-9.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 10.5a6.5 6.5 0 0 1 13 0z'/><path d='M6.75 10.5l4.35 9.8a1 1 0 0 0 1.8 0l4.35-9.8z'/><path d='M10 14.25h4'/></g>"};

register('ice-cream', drawings);

export default drawings;
