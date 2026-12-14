import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/><path d='M8.75 10v3.5M12 8v7.5M15.25 10v3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 10v3.5M12 8v7.5M15.25 10v3.5' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.25A8.5 8.5 0 1 1 8.01 19.26L4.09 20.42L4.49 15.74A8.5 8.5 0 0 1 12 3.25z'/><path d='M8.75 10v3.5M12 8v7.5M15.25 10v3.5'/></g>"};

register('speech', drawings);

export default drawings;
