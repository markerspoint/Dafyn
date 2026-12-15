import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.88 4.9L18.62 10.85Q20.5 12 18.62 13.15L8.88 19.1Q7 20.25 7 18.05L7 5.95Q7 3.75 8.88 4.9z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.88 4.9L18.62 10.85Q20.5 12 18.62 13.15L8.88 19.1Q7 20.25 7 18.05L7 5.95Q7 3.75 8.88 4.9z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.88 4.9L18.62 10.85Q20.5 12 18.62 13.15L8.88 19.1Q7 20.25 7 18.05L7 5.95Q7 3.75 8.88 4.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.88 4.9L18.62 10.85Q20.5 12 18.62 13.15L8.88 19.1Q7 20.25 7 18.05L7 5.95Q7 3.75 8.88 4.9z'/></g>"};

register('play', drawings);

export default drawings;
