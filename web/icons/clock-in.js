import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 8A6.5 6.5 0 1 1 9.38 16'/><path d='M14.5 8.25V12l2.5 1.5'/><path d='M2.5 12h7.75M7.25 9l3 3-3 3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 8.25V12l2.5 1.5'/><path d='M2.5 12h7.75M7.25 9l3 3-3 3' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='14.5' cy='12' r='6.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 12h7.75M7.25 9l3 3-3 3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='14.5' cy='12' r='6.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.38 8A6.5 6.5 0 1 1 9.38 16'/><path d='M14.5 8.25V12l2.5 1.5'/><path d='M2.5 12h7.75M7.25 9l3 3-3 3'/></g>"};

register('clock-in', drawings);

export default drawings;
