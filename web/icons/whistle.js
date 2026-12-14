import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 7.5H14a6.5 6.5 0 1 1-5.77 3.5H4.75A1.25 1.25 0 0 1 3.5 9.75v-1A1.25 1.25 0 0 1 4.75 7.5z'/><circle cx='14' cy='14' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='14' cy='14' r='2' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 7.5H14a6.5 6.5 0 1 1-5.77 3.5H4.75A1.25 1.25 0 0 1 3.5 9.75v-1A1.25 1.25 0 0 1 4.75 7.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M4.75 7.5H14a6.5 6.5 0 1 1-5.77 3.5H4.75A1.25 1.25 0 0 1 3.5 9.75v-1A1.25 1.25 0 0 1 4.75 7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 7.5H14a6.5 6.5 0 1 1-5.77 3.5H4.75A1.25 1.25 0 0 1 3.5 9.75v-1A1.25 1.25 0 0 1 4.75 7.5z'/><circle cx='14' cy='14' r='2'/></g>"};

register('whistle', drawings);

export default drawings;
