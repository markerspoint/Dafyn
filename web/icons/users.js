import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='8.25' r='3.75'/><path d='M3 20.25v-.5a5.25 5.25 0 0 1 5.25-5.25h2a5.25 5.25 0 0 1 5.25 5.25v.5z'/><path d='M15.25 4.6a3.75 3.75 0 0 1 0 7.3M18.25 14.6A5 5 0 0 1 21 19.25v1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='8.25' r='3.75'/><path d='M3 20.25v-.5a5.25 5.25 0 0 1 5.25-5.25h2a5.25 5.25 0 0 1 5.25 5.25v.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 4.6a3.75 3.75 0 0 1 0 7.3M18.25 14.6A5 5 0 0 1 21 19.25v1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><circle cx='9.25' cy='8.25' r='3.75'/><path d='M3 20.25v-.5a5.25 5.25 0 0 1 5.25-5.25h2a5.25 5.25 0 0 1 5.25 5.25v.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='8.25' r='3.75'/><path d='M3 20.25v-.5a5.25 5.25 0 0 1 5.25-5.25h2a5.25 5.25 0 0 1 5.25 5.25v.5z'/><path d='M15.25 4.6a3.75 3.75 0 0 1 0 7.3M18.25 14.6A5 5 0 0 1 21 19.25v1'/></g>"};

register('users', drawings);

export default drawings;
