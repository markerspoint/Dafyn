import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 18.75A4.5 4.5 0 0 1 6.8 9.77A5.75 5.75 0 0 1 18.25 10.37A4.25 4.25 0 0 1 17.25 18.75z'/></g>"};

register('cloud', drawings);

export default drawings;
