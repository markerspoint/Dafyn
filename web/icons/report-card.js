import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='17' height='18' rx='4'/><path d='M7.5 7.5h9M7.5 12h4.5M7.5 16h4.5M15.25 12h1.25M15.25 16h1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 7.5h9M7.5 12h4.5M7.5 16h4.5M15.25 12h1.25M15.25 16h1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='17' height='18' rx='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3' width='17' height='18' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='17' height='18' rx='4'/><path d='M7.5 7.5h9M7.5 12h4.5M7.5 16h4.5M15.25 12h1.25M15.25 16h1.25'/></g>"};

register('report-card', drawings);

export default drawings;
