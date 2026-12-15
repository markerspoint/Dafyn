import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17 20V4M13.75 7.25 17 4l3.25 3.25'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17 20V4M13.75 7.25 17 4l3.25 3.25'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>"};

register('sort-up', drawings);

export default drawings;
