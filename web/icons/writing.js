import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 3.5l4.25 4.25L9.75 18.5l-5.25 1 1-5.25z'/><path d='M13.75 6l4.25 4.25'/><path d='M14 20.5h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 6l4.25 4.25' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 3.5l4.25 4.25L9.75 18.5l-5.25 1 1-5.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 20.5h6.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M16.25 3.5l4.25 4.25L9.75 18.5l-5.25 1 1-5.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.25 3.5l4.25 4.25L9.75 18.5l-5.25 1 1-5.25z'/><path d='M13.75 6l4.25 4.25'/><path d='M14 20.5h6.5'/></g>"};

register('writing', drawings);

export default drawings;
