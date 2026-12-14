import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/><path d='M14.75 9.6a2.4 2.1 0 0 0-2.4-1.6h-.6a2 2 0 0 0 0 4h.5a2 2 0 0 1 0 4h-.6a2.4 2.1 0 0 1-2.4-1.6M12 6.5V8M12 16v1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 9.6a2.4 2.1 0 0 0-2.4-1.6h-.6a2 2 0 0 0 0 4h.5a2 2 0 0 1 0 4h-.6a2.4 2.1 0 0 1-2.4-1.6M12 6.5V8M12 16v1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='12' r='9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/><path d='M14.75 9.6a2.4 2.1 0 0 0-2.4-1.6h-.6a2 2 0 0 0 0 4h.5a2 2 0 0 1 0 4h-.6a2.4 2.1 0 0 1-2.4-1.6M12 6.5V8M12 16v1.5'/></g>"};

register('currency-dollar', drawings);

export default drawings;
