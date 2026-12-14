import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/><path d='M6.25 5.25c2 1.85 3 4.1 3 6.75s-1 4.9-3 6.75M17.75 5.25c-2 1.85-3 4.1-3 6.75s1 4.9 3 6.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 5.25c2 1.85 3 4.1 3 6.75s-1 4.9-3 6.75M17.75 5.25c-2 1.85-3 4.1-3 6.75s1 4.9 3 6.75' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='12' r='9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9'/><path d='M6.25 5.25c2 1.85 3 4.1 3 6.75s-1 4.9-3 6.75M17.75 5.25c-2 1.85-3 4.1-3 6.75s1 4.9 3 6.75'/></g>"};

register('baseball', drawings);

export default drawings;
