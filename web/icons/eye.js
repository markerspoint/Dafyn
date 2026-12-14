import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12C5 7.5 8.25 5.25 12 5.25S19 7.5 21.25 12c-2.25 4.5-5.5 6.75-9.25 6.75S5 16.5 2.75 12z'/><circle cx='12' cy='12' r='3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12C5 7.5 8.25 5.25 12 5.25S19 7.5 21.25 12c-2.25 4.5-5.5 6.75-9.25 6.75S5 16.5 2.75 12z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M2.75 12C5 7.5 8.25 5.25 12 5.25S19 7.5 21.25 12c-2.25 4.5-5.5 6.75-9.25 6.75S5 16.5 2.75 12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12C5 7.5 8.25 5.25 12 5.25S19 7.5 21.25 12c-2.25 4.5-5.5 6.75-9.25 6.75S5 16.5 2.75 12z'/><circle cx='12' cy='12' r='3'/></g>"};

register('eye', drawings);

export default drawings;
