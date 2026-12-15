import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='7' r='2.75'/><circle cx='17' cy='17' r='2.75'/><path d='M18.5 5.5l-13 13'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='7' r='2.75'/><circle cx='17' cy='17' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 5.5l-13 13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7' cy='7' r='2.75'/><circle cx='17' cy='17' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='7' r='2.75'/><circle cx='17' cy='17' r='2.75'/><path d='M18.5 5.5l-13 13'/></g>"};

register('percent', drawings);

export default drawings;
