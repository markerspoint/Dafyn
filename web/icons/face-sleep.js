import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='13' r='8'/><path d='M7 11.75h2.5M12.5 11.75h2.5M10.25 16.25h1.5'/><path d='M17.25 2.75h3.5l-3.5 4h3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 11.75h2.5M12.5 11.75h2.5M10.25 16.25h1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='13' r='8'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.25 2.75h3.5l-3.5 4h3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='11' cy='13' r='8'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='11' cy='13' r='8'/><path d='M7 11.75h2.5M12.5 11.75h2.5M10.25 16.25h1.5'/><path d='M17.25 2.75h3.5l-3.5 4h3.5'/></g>"};

register('face-sleep', drawings);

export default drawings;
