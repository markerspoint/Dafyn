import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3h3.75l2.75 5 2.75-5h3.75l-4 7.25h-5z'/><circle cx='12' cy='15' r='5.75'/><circle cx='12' cy='15' r='2.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15' r='2.25' stroke-width='1.6'/><path d='M8 9.5h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3h3.75l2.75 5 2.75-5h3.75l-4 7.25h-5z'/><circle cx='12' cy='15' r='5.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M5.5 3h3.75l2.75 5 2.75-5h3.75l-4 7.25h-5z'/><circle cx='12' cy='15' r='5.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3h3.75l2.75 5 2.75-5h3.75l-4 7.25h-5z'/><circle cx='12' cy='15' r='5.75'/><circle cx='12' cy='15' r='2.25'/></g>"};

register('medal', drawings);

export default drawings;
