import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.4 4.07A8.5 8.5 0 1 0 19.93 13.6A7 7 0 0 1 10.4 4.07z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.4 4.07A8.5 8.5 0 1 0 19.93 13.6A7 7 0 0 1 10.4 4.07z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M10.4 4.07A8.5 8.5 0 1 0 19.93 13.6A7 7 0 0 1 10.4 4.07z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.4 4.07A8.5 8.5 0 1 0 19.93 13.6A7 7 0 0 1 10.4 4.07z'/></g>"};

register('moon', drawings);

export default drawings;
