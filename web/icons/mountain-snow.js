import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 19.75 10.3 5.6a1.9 1.9 0 0 1 3.4 0L21.25 19.75z'/><path d='M7.6 10.75l2.1 1.75 2.3-1.75 2.3 1.75 2.1-1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 10.75l2.1 1.75 2.3-1.75 2.3 1.75 2.1-1.75' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 19.75 10.3 5.6a1.9 1.9 0 0 1 3.4 0L21.25 19.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M2.75 19.75 10.3 5.6a1.9 1.9 0 0 1 3.4 0L21.25 19.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 19.75 10.3 5.6a1.9 1.9 0 0 1 3.4 0L21.25 19.75z'/><path d='M7.6 10.75l2.1 1.75 2.3-1.75 2.3 1.75 2.1-1.75'/></g>"};

register('mountain-snow', drawings);

export default drawings;
