import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5V6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14'/><path d='M9 4.5v16M15 4.5v16M3 10h18M3 15.25h18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4.5v16M15 4.5v16M3 10h18M3 15.25h18' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5V6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3 20.5V6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5V6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14'/><path d='M9 4.5v16M15 4.5v16M3 10h18M3 15.25h18'/></g>"};

register('goal-net', drawings);

export default drawings;
