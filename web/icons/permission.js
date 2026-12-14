import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><path d='M7 9l1.5 1.5 2.75-2.75M13.75 9.25h3.25M7.5 14.25l2.75 2.75M10.25 14.25 7.5 17M13.75 15.5h3.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 9l1.5 1.5 2.75-2.75M13.75 9.25h3.25M7.5 14.25l2.75 2.75M10.25 14.25 7.5 17M13.75 15.5h3.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><path d='M7 9l1.5 1.5 2.75-2.75M13.75 9.25h3.25M7.5 14.25l2.75 2.75M10.25 14.25 7.5 17M13.75 15.5h3.25'/></g>"};

register('permission', drawings);

export default drawings;
