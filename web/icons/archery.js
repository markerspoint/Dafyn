import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3c5.5 2 8.75 5.25 8.75 9s-3.25 7-8.75 9V3M3.5 12H17.5M3 9.25 5.5 12 3 14.75'/><path d='M17 9.25 21 12l-4 2.75z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17 9.25 21 12l-4 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3c5.5 2 8.75 5.25 8.75 9s-3.25 7-8.75 9V3M3.5 12H17.5M3 9.25 5.5 12 3 14.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M17 9.25 21 12l-4 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 3c5.5 2 8.75 5.25 8.75 9s-3.25 7-8.75 9V3M3.5 12H17.5M3 9.25 5.5 12 3 14.75'/><path d='M17 9.25 21 12l-4 2.75z'/></g>"};

register('archery', drawings);

export default drawings;
