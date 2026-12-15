import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 5.83 10.39 12l-6.44 6.17'/><path d='M13.34 18.17h6.71'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 6.25 10.5 12l-6 5.75' fill='none' stroke-width='3'/><path d='M13.25 17.75h6.25' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.95 5.83 10.39 12l-6.44 6.17' fill='none' stroke-width='3'/><path d='M13.34 18.17h6.71' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.95 5.83 10.39 12l-6.44 6.17'/><path d='M13.34 18.17h6.71'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 6.25 10.5 12l-6 5.75' fill='none' stroke-width='3'/><path d='M13.25 17.75h6.25' fill='none' stroke-width='3'/></g>"};

register('cli', drawings);

export default drawings;
