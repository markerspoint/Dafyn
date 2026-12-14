import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/><circle cx='12' cy='10.25' r='3.5'/><path d='M8.5 10.25h7'/><path d='M9.5 17h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.25' r='3.5' stroke-width='1.6'/><path d='M8.75 10.25h6.5' stroke-width='1.4'/><path d='M9.5 17h5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/><circle cx='12' cy='10.25' r='3.5'/><path d='M8.5 10.25h7'/><path d='M9.5 17h5'/></g>"};

register('passport', drawings);

export default drawings;
