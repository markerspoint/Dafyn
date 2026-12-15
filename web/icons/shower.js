import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 12.5a4.5 4.5 0 0 1 9 0z'/><path d='M15 7.5V7a3.5 3.5 0 0 0-3.5-3.5h-3A3.5 3.5 0 0 0 5 7v14'/><path d='M12 15.75l-.75 3M15 15.75v3.5M18 15.75l.75 3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 12.5a4.5 4.5 0 0 1 9 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 7.5V7a3.5 3.5 0 0 0-3.5-3.5h-3A3.5 3.5 0 0 0 5 7v14'/><path d='M12 15.75l-.75 3M15 15.75v3.5M18 15.75l.75 3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.5 12.5a4.5 4.5 0 0 1 9 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 12.5a4.5 4.5 0 0 1 9 0z'/><path d='M15 7.5V7a3.5 3.5 0 0 0-3.5-3.5h-3A3.5 3.5 0 0 0 5 7v14'/><path d='M12 15.75l-.75 3M15 15.75v3.5M18 15.75l.75 3'/></g>"};

register('shower', drawings);

export default drawings;
