import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.31'/><path d='M15.31 12v1.18a2.6 2.6 0 0 0 5.19 0V12a8.5 8.5 0 1 0 -3.4 6.8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.31 12v1.18a2.6 2.6 0 0 0 5.19 0V12a8.5 8.5 0 1 0 -3.4 6.8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.31'/><path d='M15.31 12v1.18a2.6 2.6 0 0 0 5.19 0V12a8.5 8.5 0 1 0 -3.4 6.8'/></g>"};

register('at-sign', drawings);

export default drawings;
