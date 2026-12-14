import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='5' width='18' height='14' rx='3.5'/><path d='M6.75 10h6M6.75 14h4'/><rect x='14.75' y='8.75' width='2.75' height='3' rx='0.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 10h6M6.75 14h4'/><rect x='14.75' y='8.75' width='2.75' height='3' rx='0.75' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='5' width='18' height='14' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3' y='5' width='18' height='14' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='5' width='18' height='14' rx='3.5'/><path d='M6.75 10h6M6.75 14h4'/><rect x='14.75' y='8.75' width='2.75' height='3' rx='0.75'/></g>"};

register('label-shipping', drawings);

export default drawings;
