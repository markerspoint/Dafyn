import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/><path d='M4.5 9h15M4.5 15h15'/><path d='M10.25 5.75h3.5M10.25 12h3.5M10.25 18.25h3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9h15M4.5 15h15' stroke-width='1.5'/><path d='M10.25 5.75h3.5M10.25 12h3.5M10.25 18.25h3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/><path d='M4.5 9h15M4.5 15h15'/><path d='M10.25 5.75h3.5M10.25 12h3.5M10.25 18.25h3.5'/></g>"};

register('file-cabinet', drawings);

export default drawings;
