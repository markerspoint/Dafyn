import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/><path d='M10.25 6.5h3.5'/><circle cx='12' cy='11.5' r='2.25'/><path d='M9 17h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 6.5h3.5'/><circle cx='12' cy='11.5' r='2.25' fill='black'/><path d='M9 17h6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.75' width='14' height='18.5' rx='3.5'/><path d='M10.25 6.5h3.5'/><circle cx='12' cy='11.5' r='2.25'/><path d='M9 17h6'/></g>"};

register('id-badge', drawings);

export default drawings;
