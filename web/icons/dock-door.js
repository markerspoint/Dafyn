import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V7a3.5 3.5 0 0 1 3.5-3.5h10A3.5 3.5 0 0 1 20.5 7v13.5'/><path d='M7.5 8.25h9M7.5 12h9M7.5 15.75h9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8.25h9M7.5 12h9M7.5 15.75h9'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V7a3.5 3.5 0 0 1 3.5-3.5h10A3.5 3.5 0 0 1 20.5 7v13.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.5 20.5V7a3.5 3.5 0 0 1 3.5-3.5h10A3.5 3.5 0 0 1 20.5 7v13.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5V7a3.5 3.5 0 0 1 3.5-3.5h10A3.5 3.5 0 0 1 20.5 7v13.5'/><path d='M7.5 8.25h9M7.5 12h9M7.5 15.75h9'/></g>"};

register('dock-door', drawings);

export default drawings;
