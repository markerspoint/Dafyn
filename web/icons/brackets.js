import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75H7.25a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25H8.5M15.5 3.75h1.25A2.25 2.25 0 0 1 19 6v12a2.25 2.25 0 0 1-2.25 2.25H15.5'/></g>"};

register('brackets', drawings);

export default drawings;
