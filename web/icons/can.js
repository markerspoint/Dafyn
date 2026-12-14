import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 2.75h8l2 2.75v13l-2 2.75H8l-2-2.75v-13z'/><path d='M6 6.25h12M6 17.75h12'/><path d='M9 12.25c1-.75 2-.75 3 0s2 .75 3 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 6.25h14M5 17.75h14' stroke-width='1.5'/><path d='M9 12.25c1-.75 2-.75 3 0s2 .75 3 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 2.75h8l2 2.75v13l-2 2.75H8l-2-2.75v-13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M8 2.75h8l2 2.75v13l-2 2.75H8l-2-2.75v-13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 2.75h8l2 2.75v13l-2 2.75H8l-2-2.75v-13z'/><path d='M6 6.25h12M6 17.75h12'/><path d='M9 12.25c1-.75 2-.75 3 0s2 .75 3 0'/></g>"};

register('can', drawings);

export default drawings;
