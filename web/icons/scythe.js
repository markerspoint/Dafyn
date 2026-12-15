import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 3.5C12 3 6 5.25 2.75 10c4.5-2.75 9.75-4 14.75-3.5z'/><path d='M17.75 4 11.25 20.75M13.25 14.25l3.25 1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 3.5C12 3 6 5.25 2.75 10c4.5-2.75 9.75-4 14.75-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 4 11.25 20.75M13.25 14.25l3.25 1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.75 3.5C12 3 6 5.25 2.75 10c4.5-2.75 9.75-4 14.75-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.75 3.5C12 3 6 5.25 2.75 10c4.5-2.75 9.75-4 14.75-3.5z'/><path d='M17.75 4 11.25 20.75M13.25 14.25l3.25 1.5'/></g>"};

register('scythe', drawings);

export default drawings;
