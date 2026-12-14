import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><path d='M9.5 9.5a2.5 2.5 0 1 1 3.6 2.25c-.65.35-1.1.95-1.1 1.7v.3'/><circle cx='12' cy='16.75' r='0.6' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 9.5a2.5 2.5 0 1 1 3.6 2.25c-.65.35-1.1.95-1.1 1.7v.3'/><circle cx='12' cy='16.9' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='12' r='8.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><path d='M9.5 9.5a2.5 2.5 0 1 1 3.6 2.25c-.65.35-1.1.95-1.1 1.7v.3'/><circle cx='12' cy='16.75' r='0.6' fill='currentColor'/></g>"};

register('help', drawings);

export default drawings;
