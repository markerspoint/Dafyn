import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 20.25 7v10L12 21.25 3.75 17V7z'/><path d='M4.25 7.25 12 11.25l7.75-4M12 11.25v9.5M8 4.85l7.9 4.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.25 12 11.25l7.75-4M12 11.25v9.5M8 4.85l7.9 4.2' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 20.25 7v10L12 21.25 3.75 17V7z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75 20.25 7v10L12 21.25 3.75 17V7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 20.25 7v10L12 21.25 3.75 17V7z'/><path d='M4.25 7.25 12 11.25l7.75-4M12 11.25v9.5M8 4.85l7.9 4.2'/></g>"};

register('package-box', drawings);

export default drawings;
