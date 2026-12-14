import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='5' width='19' height='14' rx='3.75'/><rect x='6' y='9' width='6' height='6' rx='1.5'/><path d='M15.5 9.5a3.5 3.5 0 0 1 0 5M17.75 8a6 6 0 0 1 0 8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6' y='9' width='6' height='6' rx='1.5'/><path d='M15.5 9.5a3.5 3.5 0 0 1 0 5M17.75 8a6 6 0 0 1 0 8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='5' width='19' height='14' rx='3.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.5' y='5' width='19' height='14' rx='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='5' width='19' height='14' rx='3.75'/><rect x='6' y='9' width='6' height='6' rx='1.5'/><path d='M15.5 9.5a3.5 3.5 0 0 1 0 5M17.75 8a6 6 0 0 1 0 8'/></g>"};

register('rfid', drawings);

export default drawings;
