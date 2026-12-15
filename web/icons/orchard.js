import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='9' r='3.75'/><circle cx='17' cy='9' r='3.75'/><path d='M7 12.75v7.75M17 12.75v7.75M3 20.5h18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='9' r='3.75'/><circle cx='17' cy='9' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 12.75v7.75M17 12.75v7.75M3 20.5h18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7' cy='9' r='3.75'/><circle cx='17' cy='9' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='9' r='3.75'/><circle cx='17' cy='9' r='3.75'/><path d='M7 12.75v7.75M17 12.75v7.75M3 20.5h18'/></g>"};

register('orchard', drawings);

export default drawings;
