import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.81 10.31a13 13 0 0 1 18.38 0M5.81 13.31a8.75 8.75 0 0 1 12.38 0M8.82 16.32a4.5 4.5 0 0 1 6.36 0M12 19.5h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.69 12.52a10.85 10.85 0 0 1 16.62 0M6.94 15.26a6.6 6.6 0 0 1 10.12 0M10.16 17.96a2.4 2.4 0 0 1 3.68 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.5 2.81 10.31a13 13 0 0 1 18.38 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 19.5 2.81 10.31a13 13 0 0 1 18.38 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.81 10.31a13 13 0 0 1 18.38 0M5.81 13.31a8.75 8.75 0 0 1 12.38 0M8.82 16.32a4.5 4.5 0 0 1 6.36 0M12 19.5h0'/></g>"};

register('wifi', drawings);

export default drawings;
