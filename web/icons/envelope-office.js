import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5' width='18.5' height='14' rx='3.5'/><path d='M3.5 7l7.3 5.5a2 2 0 0 0 2.4 0L20.5 7'/><path d='M3.75 18 9.5 13M20.25 18 14.5 13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7l7.3 5.5a2 2 0 0 0 2.4 0L20.5 7'/><path d='M3.75 18 9.5 13M20.25 18 14.5 13' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5' width='18.5' height='14' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.75' y='5' width='18.5' height='14' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='5' width='18.5' height='14' rx='3.5'/><path d='M3.5 7l7.3 5.5a2 2 0 0 0 2.4 0L20.5 7'/><path d='M3.75 18 9.5 13M20.25 18 14.5 13'/></g>"};

register('envelope-office', drawings);

export default drawings;
