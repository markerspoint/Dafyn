import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72'/><path d='M13.42 5.39 10.58 18.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72' fill='none' stroke-width='3'/><path d='M13.42 5.39 10.58 18.61' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72' fill='none' stroke-width='3'/><path d='M13.42 5.39 10.58 18.61' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7.28 3.5 12l4.25 4.72M16.25 7.28 20.5 12l-4.25 4.72'/><path d='M13.42 5.39 10.58 18.61'/></g>"};

register('code-inline', drawings);

export default drawings;
