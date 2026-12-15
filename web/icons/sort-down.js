import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17 4v16M13.75 16.75 17 20l3.25-3.25'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 16.75 17 20l3.25-3.25z'/><path d='M17 4v14.5'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.75 16.75 17 20l3.25-3.25z'/><path d='M17 4v14.5'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17 4v16M13.75 16.75 17 20l3.25-3.25'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 16.75 17 20l3.25-3.25z'/><path d='M17 4v14.5'/><path d='M3.75 6.5h8.5M3.75 12h6.5M3.75 17.5h4.5'/></g>"};

register('sort-down', drawings);

export default drawings;
