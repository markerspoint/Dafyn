import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/><path d='M2.5 8.25H6.5M2.5 15.75H6.5M15.25 8.25 21 12l-5.75 3.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 8.25H6.5M2.5 15.75H6.5M15.25 8.25 21 12l-5.75 3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/><path d='M2.5 8.25H6.5M2.5 15.75H6.5M15.25 8.25 21 12l-5.75 3.75'/></g>"};

register('lens', drawings);

export default drawings;
