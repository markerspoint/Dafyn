import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M15.5 8.5l-7 7'/><circle cx='9' cy='9' r='1.6'/><circle cx='15' cy='15' r='1.6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 8.5l-7 7'/><circle cx='9' cy='9' r='1.6' fill='black'/><circle cx='15' cy='15' r='1.6' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M15.5 8.5l-7 7'/><circle cx='9' cy='9' r='1.6'/><circle cx='15' cy='15' r='1.6'/></g>"};

register('coverage', drawings);

export default drawings;
