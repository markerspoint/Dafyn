import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 15.5 12 3.5l5.5 12M8.4 11.25h7.2'/><rect x='3.5' y='18.25' width='17' height='2.75' rx='1.375'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 15.5 12 3.5l5.5 12M8.4 11.25h7.2' fill='none' stroke-width='3'/><rect x='3.5' y='18.25' width='17' height='2.75' rx='1.375'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 15.5 12 3.5l5.5 12M8.4 11.25h7.2' fill='none' stroke-width='3'/><rect x='3.5' y='18.25' width='17' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 15.5 12 3.5l5.5 12M8.4 11.25h7.2'/><rect x='3.5' y='18.25' width='17' height='2.75' rx='1.375'/></g>"};

register('text-color', drawings);

export default drawings;
