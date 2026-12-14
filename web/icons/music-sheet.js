import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/><path d='M8 7h8M8 10.5h8M14.5 17.5v-4'/><circle cx='13' cy='17.5' r='1.5' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 7h8M8 10.5h8M14.5 17.5v-4'/><circle cx='13' cy='17.5' r='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='2.5' width='15' height='19' rx='3.5'/><path d='M8 7h8M8 10.5h8M14.5 17.5v-4'/><circle cx='13' cy='17.5' r='1.5' fill='currentColor'/></g>"};

register('music-sheet', drawings);

export default drawings;
