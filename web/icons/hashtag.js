import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.75 8 20.25M16 3.75l-2 16.5M4.5 9h15M4.5 15h15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points='9.33,9 15.33,9 14.6,15 8.6,15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.75 8 20.25M16 3.75l-2 16.5M4.5 9h15M4.5 15h15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><polygon points='9.33,9 15.33,9 14.6,15 8.6,15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 3.75 8 20.25M16 3.75l-2 16.5M4.5 9h15M4.5 15h15'/></g>"};

register('hashtag', drawings);

export default drawings;
