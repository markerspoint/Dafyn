import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='7' width='19' height='10' rx='3'/><path d='M2.5 10.5h19M6.5 13.5v.5M9.75 13.5v.5M13 13.5v.5M16.25 13.5v.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M1.5 10.5h21' stroke-width='1.6'/><path d='M6.5 13.5v.5M9.75 13.5v.5M13 13.5v.5M16.25 13.5v.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='7' width='19' height='10' rx='3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='2.5' y='7' width='19' height='10' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='7' width='19' height='10' rx='3'/><path d='M2.5 10.5h19M6.5 13.5v.5M9.75 13.5v.5M13 13.5v.5M16.25 13.5v.5'/></g>"};

register('harmonica', drawings);

export default drawings;
