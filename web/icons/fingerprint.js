import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='7' ry='9'/><path d='M8.5 18.25v-6.75a3.5 3.5 0 0 1 7 0v1.75M12 11.5V16M15.5 16.25v1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 18.25v-6.75a3.5 3.5 0 0 1 7 0v1.75M12 11.5V16M15.5 16.25v1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='7' ry='9'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><ellipse cx='12' cy='12' rx='7' ry='9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='12' rx='7' ry='9'/><path d='M8.5 18.25v-6.75a3.5 3.5 0 0 1 7 0v1.75M12 11.5V16M15.5 16.25v1.75'/></g>"};

register('fingerprint', drawings);

export default drawings;
