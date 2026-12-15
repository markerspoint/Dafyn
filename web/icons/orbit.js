import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4'/><circle cx='18.01' cy='5.99' r='2.25'/><path d='M19.94 8.95A8.5 8.5 0 1 1 15.05 4.06'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4'/><circle cx='18.01' cy='5.99' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.94 8.95A8.5 8.5 0 1 1 15.05 4.06'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='4'/><circle cx='18.01' cy='5.99' r='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4'/><circle cx='18.01' cy='5.99' r='2.25'/><path d='M19.94 8.95A8.5 8.5 0 1 1 15.05 4.06'/></g>"};

register('orbit', drawings);

export default drawings;
