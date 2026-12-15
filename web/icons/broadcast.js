import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25'/><path d='M8.81 8.81a4.49 4.49 0 0 0 0 6.38M15.19 8.81a4.49 4.49 0 0 1 0 6.38M5.98 5.98a8.53 8.53 0 0 0 0 12.03M18.02 5.98a8.53 8.53 0 0 1 0 12.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.81 8.81a4.49 4.49 0 0 0 0 6.38M15.19 8.81a4.49 4.49 0 0 1 0 6.38M5.98 5.98a8.53 8.53 0 0 0 0 12.03M18.02 5.98a8.53 8.53 0 0 1 0 12.03' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='2.25'/><path d='M8.81 8.81a4.49 4.49 0 0 0 0 6.38M15.19 8.81a4.49 4.49 0 0 1 0 6.38M5.98 5.98a8.53 8.53 0 0 0 0 12.03M18.02 5.98a8.53 8.53 0 0 1 0 12.03'/></g>"};

register('broadcast', drawings);

export default drawings;
