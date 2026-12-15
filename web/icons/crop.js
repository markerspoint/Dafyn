import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.25V14.51a2.09 2.09 0 0 0 2.09 2.09h10.26M4.25 7.39H14.51a2.09 2.09 0 0 1 2.09 2.09v10.26'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.39' y='7.39' width='9.22' height='9.22' rx='2.09'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.25V14.51a2.09 2.09 0 0 0 2.09 2.09h10.26M4.25 7.39H14.51a2.09 2.09 0 0 1 2.09 2.09v10.26'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.39' y='7.39' width='9.22' height='9.22' rx='2.09'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 4.25V14.51a2.09 2.09 0 0 0 2.09 2.09h10.26M4.25 7.39H14.51a2.09 2.09 0 0 1 2.09 2.09v10.26'/></g>"};

register('crop', drawings);

export default drawings;
