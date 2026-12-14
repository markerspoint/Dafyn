import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3C8.25 3 5.25 8.75 5.25 13.75a6.75 6.75 0 0 0 13.5 0C18.75 8.75 15.75 3 12 3z'/><path d='M8.75 14.25a3.25 3.25 0 0 0 2.25 2.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 14.25a3.25 3.25 0 0 0 2.25 2.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3C8.25 3 5.25 8.75 5.25 13.75a6.75 6.75 0 0 0 13.5 0C18.75 8.75 15.75 3 12 3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M12 3C8.25 3 5.25 8.75 5.25 13.75a6.75 6.75 0 0 0 13.5 0C18.75 8.75 15.75 3 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3C8.25 3 5.25 8.75 5.25 13.75a6.75 6.75 0 0 0 13.5 0C18.75 8.75 15.75 3 12 3z'/><path d='M8.75 14.25a3.25 3.25 0 0 0 2.25 2.75'/></g>"};

register('egg', drawings);

export default drawings;
