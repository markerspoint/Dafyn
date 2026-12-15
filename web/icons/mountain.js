import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19.5l5-8 2.25 3.25 4.25-9.75 6 14.5z'/><path d='M12.5 10.1l1.25 1.15 1.5-1.4 1.1 1.15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 10.1l1.25 1.15 1.5-1.4 1.1 1.15' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19.5l5-8 2.25 3.25 4.25-9.75 6 14.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 19.5l5-8 2.25 3.25 4.25-9.75 6 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 19.5l5-8 2.25 3.25 4.25-9.75 6 14.5z'/><path d='M12.5 10.1l1.25 1.15 1.5-1.4 1.1 1.15'/></g>"};

register('mountain', drawings);

export default drawings;
