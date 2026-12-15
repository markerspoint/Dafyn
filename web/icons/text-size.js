import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5h10.5M8.75 5v14.5'/><path d='M14.5 11.5h6M17.5 11.5v8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5h10.5M8.75 5v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.5h6M17.5 11.5v8' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5h10.5M8.75 5v14.5' fill='none' stroke-width='3'/><path d='M14.5 11.5h6M17.5 11.5v8' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5h10.5M8.75 5v14.5'/><path d='M14.5 11.5h6M17.5 11.5v8'/></g>"};

register('text-size', drawings);

export default drawings;
