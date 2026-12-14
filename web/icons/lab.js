import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5v5.25l-5 9a2.25 2.25 0 0 0 2 3.25h10a2.25 2.25 0 0 0 2-3.25l-5-9V3.5'/><path d='M8.5 3.5h7'/><path d='M7.5 14.75h9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 14.75h9'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5v5.25l-5 9a2.25 2.25 0 0 0 2 3.25h10a2.25 2.25 0 0 0 2-3.25l-5-9V3.5z'/><path d='M8.75 3.5h6.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M10 3.5v5.25l-5 9a2.25 2.25 0 0 0 2 3.25h10a2.25 2.25 0 0 0 2-3.25l-5-9V3.5z'/><path d='M8.75 3.5h6.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.5v5.25l-5 9a2.25 2.25 0 0 0 2 3.25h10a2.25 2.25 0 0 0 2-3.25l-5-9V3.5'/><path d='M8.5 3.5h7'/><path d='M7.5 14.75h9'/></g>"};

register('lab', drawings);

export default drawings;
