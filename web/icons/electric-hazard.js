import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.27 4.75a2 2 0 0 1 3.46 0l7 12.25a2 2 0 0 1-1.73 3H5a2 2 0 0 1-1.73-3z'/><path d='M13 9.25l-2.5 4.25h3L11 17.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9.25l-2.5 4.25h3L11 17.75' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.27 4.75a2 2 0 0 1 3.46 0l7 12.25a2 2 0 0 1-1.73 3H5a2 2 0 0 1-1.73-3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M10.27 4.75a2 2 0 0 1 3.46 0l7 12.25a2 2 0 0 1-1.73 3H5a2 2 0 0 1-1.73-3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.27 4.75a2 2 0 0 1 3.46 0l7 12.25a2 2 0 0 1-1.73 3H5a2 2 0 0 1-1.73-3z'/><path d='M13 9.25l-2.5 4.25h3L11 17.75'/></g>"};

register('electric-hazard', drawings);

export default drawings;
