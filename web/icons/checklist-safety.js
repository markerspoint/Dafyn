import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='3' width='16' height='18' rx='4.5'/><path d='M7.5 8.75l1.25 1.25 2.25-2.5M13.25 9h3.25M7.5 15l1.25 1.25 2.25-2.5M13.25 15.25h3.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8.75l1.25 1.25 2.25-2.5M13.25 9h3.25M7.5 15l1.25 1.25 2.25-2.5M13.25 15.25h3.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='3' width='16' height='18' rx='4.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4' y='3' width='16' height='18' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='3' width='16' height='18' rx='4.5'/><path d='M7.5 8.75l1.25 1.25 2.25-2.5M13.25 9h3.25M7.5 15l1.25 1.25 2.25-2.5M13.25 15.25h3.25'/></g>"};

register('checklist-safety', drawings);

export default drawings;
