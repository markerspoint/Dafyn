import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/><path d='M8.75 14.75a3.25 3.25 0 0 0 2.75 3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 14.75a3.25 3.25 0 0 0 2.75 3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75C9.5 5.75 5 10.25 5 14.5a7 7 0 0 0 14 0C19 10.25 14.5 5.75 12 2.75z'/><path d='M8.75 14.75a3.25 3.25 0 0 0 2.75 3'/></g>"};

register('droplet', drawings);

export default drawings;
