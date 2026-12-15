import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 7.5 3.25 16.5h8z'/><path d='M16 3.5l-5 13h10z'/><path d='M7.25 16.5v4M16 16.5v4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 7.5 3.25 16.5h8z'/><path d='M16 3.5l-5 13h10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 16.5v4M16 16.5v4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 7.5 3.25 16.5h8z'/><path d='M16 3.5l-5 13h10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 7.5 3.25 16.5h8z'/><path d='M16 3.5l-5 13h10z'/><path d='M7.25 16.5v4M16 16.5v4'/></g>"};

register('forest', drawings);

export default drawings;
