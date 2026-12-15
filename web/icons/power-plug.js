import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8.25h13v3.5a6.5 6.5 0 0 1-13 0z'/><path d='M9.25 3.5v4.75M14.75 3.5v4.75M12 18.25v2.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8.25h13v3.5a6.5 6.5 0 0 1-13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 3.5v4.75M14.75 3.5v4.75M12 18.25v2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 8.25h13v3.5a6.5 6.5 0 0 1-13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8.25h13v3.5a6.5 6.5 0 0 1-13 0z'/><path d='M9.25 3.5v4.75M14.75 3.5v4.75M12 18.25v2.75'/></g>"};

register('power-plug', drawings);

export default drawings;
