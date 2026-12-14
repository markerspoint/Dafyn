import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='6.25'/><path d='M8.5 14.5 7.5 21l4.5-2 4.5 2-1-6.5'/><path d='M9.75 11.75 12 6.25l2.25 5.5M10.5 10h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 11.75 12 6.25l2.25 5.5M10.5 10h3'/><path d='M7.75 15.6a6.75 6.75 0 0 0 8.5 0' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='6.25'/><path d='M8.5 14.5 7.5 21l4.5-2 4.5 2-1-6.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='9.25' r='6.25'/><path d='M8.5 14.5 7.5 21l4.5-2 4.5 2-1-6.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='6.25'/><path d='M8.5 14.5 7.5 21l4.5-2 4.5 2-1-6.5'/><path d='M9.75 11.75 12 6.25l2.25 5.5M10.5 10h3'/></g>"};

register('grade', drawings);

export default drawings;
