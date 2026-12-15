import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10' fill='none' stroke-width='3'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0' fill='none' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 5.16h16M4 10.16h10' fill='none' stroke-width='3'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0' fill='none' stroke-width='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0'/></g>"};

register('lint', drawings);

export default drawings;
