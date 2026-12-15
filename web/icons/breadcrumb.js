import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 8.5h6.25l3.25 3.5-3.25 3.5H4z'/><path d='M13 8.5h4.5l3 3.5-3 3.5H13l3-3.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 8.5h6.25l3.25 3.5-3.25 3.5H4z'/><path d='M13 8.5h4.5l3 3.5-3 3.5H13l3-3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 8.5h6.25l3.25 3.5-3.25 3.5H4z'/><path d='M13 8.5h4.5l3 3.5-3 3.5H13l3-3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 8.5h6.25l3.25 3.5-3.25 3.5H4z'/><path d='M13 8.5h4.5l3 3.5-3 3.5H13l3-3.5z'/></g>"};

register('breadcrumb', drawings);

export default drawings;
