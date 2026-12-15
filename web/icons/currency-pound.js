import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/><path d='M14.75 8.75a2.6 2.6 0 0 0-4.75 1.4V14.5a2 2 0 0 1-1.25 1.85H15.5M8.5 12.25h4.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 8.75a2.6 2.6 0 0 0-4.75 1.4V14.5a2 2 0 0 1-1.25 1.85H15.5M8.5 12.25h4.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/><path d='M14.75 8.75a2.6 2.6 0 0 0-4.75 1.4V14.5a2 2 0 0 1-1.25 1.85H15.5M8.5 12.25h4.75'/></g>"};

register('currency-pound', drawings);

export default drawings;
