import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75l2.2 7.05 7.05 2.2-7.05 2.2L12 21.25l-2.2-7.05L2.75 12l7.05-2.2z'/><circle cx='12' cy='12' r='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75l2.2 7.05 7.05 2.2-7.05 2.2L12 21.25l-2.2-7.05L2.75 12l7.05-2.2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 2.75l2.2 7.05 7.05 2.2-7.05 2.2L12 21.25l-2.2-7.05L2.75 12l7.05-2.2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75l2.2 7.05 7.05 2.2-7.05 2.2L12 21.25l-2.2-7.05L2.75 12l7.05-2.2z'/><circle cx='12' cy='12' r='1.5'/></g>"};

register('compass-rose', drawings);

export default drawings;
