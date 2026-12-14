import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 5.2a1.5 1.5 0 0 1 2.6 0l7.5 13.05A1.5 1.5 0 0 1 19.5 20.5h-15a1.5 1.5 0 0 1-1.3-2.25z'/><path d='M9 20.5l3-8.5 3 8.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 20.5l3-8.5 3 8.5z' fill='black' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 5.2a1.5 1.5 0 0 1 2.6 0l7.5 13.05A1.5 1.5 0 0 1 19.5 20.5h-15a1.5 1.5 0 0 1-1.3-2.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M10.7 5.2a1.5 1.5 0 0 1 2.6 0l7.5 13.05A1.5 1.5 0 0 1 19.5 20.5h-15a1.5 1.5 0 0 1-1.3-2.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 5.2a1.5 1.5 0 0 1 2.6 0l7.5 13.05A1.5 1.5 0 0 1 19.5 20.5h-15a1.5 1.5 0 0 1-1.3-2.25z'/><path d='M9 20.5l3-8.5 3 8.5'/></g>"};

register('tent-camping', drawings);

export default drawings;
