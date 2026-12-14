import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 20.5v-2a1.5 1.5 0 0 1 3 0v2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 21v-2.5a1.5 1.5 0 0 1 3 0V21z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 9.5a6 6 0 0 1 12 0V18.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'/><path d='M6 9.5h12M6 14.5h12'/><path d='M10.5 20.5v-2a1.5 1.5 0 0 1 3 0v2'/></g>"};

register('silo', drawings);

export default drawings;
