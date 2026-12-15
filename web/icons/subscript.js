import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6l8 9.5M11.75 6l-8 9.5'/><path d='M15.5 15a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 20h4.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6l8 9.5M11.75 6l-8 9.5' fill='none' stroke-width='3'/><path d='M15.5 15a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 20h4.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 6l8 9.5M11.75 6l-8 9.5' fill='none' stroke-width='3'/><path d='M15.5 15a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 20h4.25' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 6l8 9.5M11.75 6l-8 9.5'/><path d='M15.5 15a2.1 2.1 0 0 1 4.2.05c0 .75-.4 1.3-.95 1.85L15.5 20h4.25'/></g>"};

register('subscript', drawings);

export default drawings;
