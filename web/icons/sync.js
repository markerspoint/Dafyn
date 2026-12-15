import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/><path d='M19 3.75v4.75h-4.75M5 20.25V15.5h4.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19 3.75v4.75h-4.75z'/><path d='M5 20.25V15.5h4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19 3.75v4.75h-4.75z'/><path d='M5 20.25V15.5h4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 12A7.5 7.5 0 0 1 18.4 8.1M19.5 12a7.5 7.5 0 0 1-13.9 3.9'/><path d='M19 3.75v4.75h-4.75M5 20.25V15.5h4.75'/></g>"};

register('sync', drawings);

export default drawings;
