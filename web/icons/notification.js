import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 11a6.25 6.25 0 0 1 12.5 0v4.5l1.5 2a1 1 0 0 1-.8 1.6H5.05a1 1 0 0 1-.8-1.6l1.5-2z'/><path d='M10.25 21.25h3.5M12 2.75v2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 11a6.25 6.25 0 0 1 12.5 0v4.5l1.5 2a1 1 0 0 1-.8 1.6H5.05a1 1 0 0 1-.8-1.6l1.5-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 21.25h3.5M12 2.75v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.75 11a6.25 6.25 0 0 1 12.5 0v4.5l1.5 2a1 1 0 0 1-.8 1.6H5.05a1 1 0 0 1-.8-1.6l1.5-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 11a6.25 6.25 0 0 1 12.5 0v4.5l1.5 2a1 1 0 0 1-.8 1.6H5.05a1 1 0 0 1-.8-1.6l1.5-2z'/><path d='M10.25 21.25h3.5M12 2.75v2'/></g>"};

register('notification', drawings);

export default drawings;
