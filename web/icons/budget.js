import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g>"};

register('budget', drawings);

export default drawings;
