import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v4l-8 8h-4a5 5 0 0 1-5-5z'/><path d='M12.5 20.5v-3a5 5 0 0 1 5-5h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.5 20.5v-3a5 5 0 0 1 5-5h3' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v4l-8 8h-4a5 5 0 0 1-5-5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.5a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v4l-8 8h-4a5 5 0 0 1-5-5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v4l-8 8h-4a5 5 0 0 1-5-5z'/><path d='M12.5 20.5v-3a5 5 0 0 1 5-5h3'/></g>"};

register('sticker', drawings);

export default drawings;
