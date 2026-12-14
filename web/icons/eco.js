import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='6'/><path d='M8 16c0-5 3-8.25 8.25-8.25C16.25 13 13 16 8 16z'/><path d='M7.25 16.75l5.5-5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 16c0-5 3-8.25 8.25-8.25C16.25 13 13 16 8 16z' fill='black'/><path d='M7.25 16.75l1.25-1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='6'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3' y='3' width='18' height='18' rx='6'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='6'/><path d='M8 16c0-5 3-8.25 8.25-8.25C16.25 13 13 16 8 16z'/><path d='M7.25 16.75l5.5-5.5'/></g>"};

register('eco', drawings);

export default drawings;
