import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5'/><path d='M14.5 11.25h6M17.5 11.25v8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.25h6M17.5 11.25v8' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.25h6M17.5 11.25v8' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5'/><path d='M14.5 11.25h6M17.5 11.25v8'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 4.75h10.5M8.75 4.75v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.25h6M17.5 11.25v8' fill='none' stroke-width='3'/></g>"};

register('text-size', drawings);

export default drawings;
