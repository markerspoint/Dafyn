import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13'/><circle cx='9' cy='13.5' r='3'/><circle cx='15.5' cy='8.75' r='2.75'/><circle cx='17' cy='15.5' r='1.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='13.5' r='3'/><circle cx='15.5' cy='8.75' r='2.75'/><circle cx='17' cy='15.5' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9' cy='13.5' r='3'/><circle cx='15.5' cy='8.75' r='2.75'/><circle cx='17' cy='15.5' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5v13a4 4 0 0 0 4 4h13'/><circle cx='9' cy='13.5' r='3'/><circle cx='15.5' cy='8.75' r='2.75'/><circle cx='17' cy='15.5' r='1.75'/></g>"};

register('chart-bubble', drawings);

export default drawings;
