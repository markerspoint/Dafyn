import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0v6.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z'/><path d='M9.25 4.25V20.5M14.75 4.25V20.5M3.5 13h17'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 4.25V20.5M14.75 4.25V20.5M3.5 13h17'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0v6.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0v6.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12a8.5 8.5 0 0 1 17 0v6.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z'/><path d='M9.25 4.25V20.5M14.75 4.25V20.5M3.5 13h17'/></g>"};

register('greenhouse', drawings);

export default drawings;
