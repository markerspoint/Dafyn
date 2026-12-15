import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.75V15a2.5 2.5 0 0 0 2.5 2.5h12.25M2.75 6.5H15a2.5 2.5 0 0 1 2.5 2.5v12.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='6.5' width='11' height='11' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.75V15a2.5 2.5 0 0 0 2.5 2.5h12.25M2.75 6.5H15a2.5 2.5 0 0 1 2.5 2.5v12.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.5' y='6.5' width='11' height='11' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.75V15a2.5 2.5 0 0 0 2.5 2.5h12.25M2.75 6.5H15a2.5 2.5 0 0 1 2.5 2.5v12.25'/></g>"};

register('crop', drawings);

export default drawings;
