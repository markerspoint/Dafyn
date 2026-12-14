import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/><path d='M9 13.75l2.25 2.25 4-4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 13.75l2.25 2.25 4-4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/><path d='M9 13.75l2.25 2.25 4-4'/></g>"};

register('cloud-check', drawings);

export default drawings;
