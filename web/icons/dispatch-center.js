import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12' width='4' height='6.5' rx='2'/><rect x='16.5' y='12' width='4' height='6.5' rx='2'/><path d='M5 13v-1a7 7 0 0 1 14 0v1'/><path d='M18.5 18.25v.25a2.5 2.5 0 0 1-2.5 2.5h-2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12' width='4' height='6.5' rx='2'/><rect x='16.5' y='12' width='4' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 13v-1a7 7 0 0 1 14 0v1'/><path d='M18.5 18.25v.25a2.5 2.5 0 0 1-2.5 2.5h-2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='12' width='4' height='6.5' rx='2'/><rect x='16.5' y='12' width='4' height='6.5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='12' width='4' height='6.5' rx='2'/><rect x='16.5' y='12' width='4' height='6.5' rx='2'/><path d='M5 13v-1a7 7 0 0 1 14 0v1'/><path d='M18.5 18.25v.25a2.5 2.5 0 0 1-2.5 2.5h-2.5'/></g>"};

register('dispatch-center', drawings);

export default drawings;
