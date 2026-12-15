import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 5.75A7.5 7.5 0 1 0 18.25 14.25 6 6 0 0 1 9.75 5.75z'/><path d='M15 3.5h4l-4 4.5h4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 5.75A7.5 7.5 0 1 0 18.25 14.25 6 6 0 0 1 9.75 5.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 3.5h4l-4 4.5h4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.75 5.75A7.5 7.5 0 1 0 18.25 14.25 6 6 0 0 1 9.75 5.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 5.75A7.5 7.5 0 1 0 18.25 14.25 6 6 0 0 1 9.75 5.75z'/><path d='M15 3.5h4l-4 4.5h4'/></g>"};

register('sleep', drawings);

export default drawings;
