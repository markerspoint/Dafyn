import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g>"};

register('target-market', drawings);

export default drawings;
