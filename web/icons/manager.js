import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='3.5'/><path d='M4 20.5v-1.5a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1.5'/><path d='M10 13.25l2 2.5 2-2.5M12 15.75v3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 13.25l2 2.5 2-2.5M12 15.75v3.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='3.5'/><path d='M4 20.5v-1.5a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='6.5' r='3.5'/><path d='M4 20.5v-1.5a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='3.5'/><path d='M4 20.5v-1.5a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1.5'/><path d='M10 13.25l2 2.5 2-2.5M12 15.75v3.5'/></g>"};

register('manager', drawings);

export default drawings;
