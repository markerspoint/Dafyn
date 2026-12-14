import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='7' width='18.5' height='10' rx='5'/><path d='M6.75 12h4.75'/><path d='M15 10.75l2.5 2.5M17.5 10.75l-2.5 2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 12h4.75'/><path d='M15 10.75l2.5 2.5M17.5 10.75l-2.5 2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='7' width='18.5' height='10' rx='5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='2.75' y='7' width='18.5' height='10' rx='5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='7' width='18.5' height='10' rx='5'/><path d='M6.75 12h4.75'/><path d='M15 10.75l2.5 2.5M17.5 10.75l-2.5 2.5'/></g>"};

register('filter-chip', drawings);

export default drawings;
