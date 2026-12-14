import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/><circle cx='10' cy='12' r='4.5'/><path d='M10 12h.01M17.75 7v6.5l-2.5 2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10' cy='12' r='4.5' stroke-width='1.6'/><path d='M10 12h.01' stroke-width='2.2'/><path d='M17.75 7v6.5l-2.5 2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='3.5' width='19' height='17' rx='3.5'/><circle cx='10' cy='12' r='4.5'/><path d='M10 12h.01M17.75 7v6.5l-2.5 2'/></g>"};

register('turntable', drawings);

export default drawings;
