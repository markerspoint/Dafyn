import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72' fill='none' stroke-width='3'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72' fill='none' stroke-width='3'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41'/></g>"};

register('spellcheck', drawings);

export default drawings;
