import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 2.75H8.75a4 4 0 0 0-4 4v10.5a4 4 0 0 0 4 4h6.5a4 4 0 0 0 4-4V8.75z'/><path d='M13.25 3v3.25a2.5 2.5 0 0 0 2.5 2.5H19'/></g>"};

register('file', drawings);

export default drawings;
