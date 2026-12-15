import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/><path d='M19.75 5v14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.75 5v14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/><path d='M19.75 5v14'/></g>"};

register('skip-forward', drawings);

export default drawings;
