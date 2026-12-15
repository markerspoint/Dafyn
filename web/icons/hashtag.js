import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.12 4.25 8.24 19.75M15.76 4.25l-1.88 15.5M4.95 9.18h14.09M4.95 14.82h14.09'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points='9.49 9.18 15.13 9.18 14.44 14.82 8.81 14.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.12 4.25 8.24 19.75M15.76 4.25l-1.88 15.5M4.95 9.18h14.09M4.95 14.82h14.09'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><polygon points='9.49 9.18 15.13 9.18 14.44 14.82 8.81 14.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.12 4.25 8.24 19.75M15.76 4.25l-1.88 15.5M4.95 9.18h14.09M4.95 14.82h14.09'/></g>"};

register('hashtag', drawings);

export default drawings;
