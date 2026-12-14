import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='17.25' r='3'/><path d='M4.25 12.25a8 8 0 0 1 15.25-3.75M20 4.5v4.25h-4.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='17.25' r='3'/><path d='M20 4.5v4.25h-4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.25a8 8 0 0 1 15.25-3.75M20 4.5v4.25h-4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='12' cy='17.25' r='3'/><path d='M20 4.5v4.25h-4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='17.25' r='3'/><path d='M4.25 12.25a8 8 0 0 1 15.25-3.75M20 4.5v4.25h-4.25'/></g>"};

register('debug', drawings);

export default drawings;
