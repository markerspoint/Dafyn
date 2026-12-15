import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 4.5h11.5M9.5 4.5v15' fill='none' stroke-width='3'/><path d='M15.25 14.5l5 5M20.25 14.5l-5 5' fill='none' stroke-width='3'/></g>"};

register('clear-format', drawings);

export default drawings;
