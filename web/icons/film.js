import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='18.5' rx='3.5'/><path d='M8.5 3v18M15.5 3v18M4 8.5h4.5M4 15.5h4.5M15.5 8.5H20M15.5 15.5H20'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3v18M15.5 3v18M4 8.5h4.5M4 15.5h4.5M15.5 8.5H20M15.5 15.5H20' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='18.5' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4' y='2.75' width='16' height='18.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='18.5' rx='3.5'/><path d='M8.5 3v18M15.5 3v18M4 8.5h4.5M4 15.5h4.5M15.5 8.5H20M15.5 15.5H20'/></g>"};

register('film', drawings);

export default drawings;
