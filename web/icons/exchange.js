import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3'/><path d='M4.5 12A7.5 7.5 0 0 1 18.5 8.25M19.25 4.25v4.5h-4.5M19.5 12A7.5 7.5 0 0 1 5.5 15.75M4.75 19.75v-4.5h4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.5 8.25M19.25 4.25v4.5h-4.5M19.5 12A7.5 7.5 0 0 1 5.5 15.75M4.75 19.75v-4.5h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3'/><path d='M4.5 12A7.5 7.5 0 0 1 18.5 8.25M19.25 4.25v4.5h-4.5M19.5 12A7.5 7.5 0 0 1 5.5 15.75M4.75 19.75v-4.5h4.5'/></g>"};

register('exchange', drawings);

export default drawings;
