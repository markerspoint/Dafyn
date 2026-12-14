import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6'/><path d='M8.75 6.75 9.5 3h5l.75 3.75M8.75 17.25 9.5 21h5l.75-3.75'/><path d='M12 9.25V12l1.75 1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.25V12l1.75 1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6'/><path d='M8.75 6.75 9.5 3h5l.75 3.75zM8.75 17.25 9.5 21h5l.75-3.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='12' r='6'/><path d='M8.75 6.75 9.5 3h5l.75 3.75zM8.75 17.25 9.5 21h5l.75-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6'/><path d='M8.75 6.75 9.5 3h5l.75 3.75M8.75 17.25 9.5 21h5l.75-3.75'/><path d='M12 9.25V12l1.75 1'/></g>"};

register('watch', drawings);

export default drawings;
