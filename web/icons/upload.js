import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.75V3.5M7.5 8 12 3.5 16.5 8'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8 12 3.5 16.5 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.75V7'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 8 12 3.5 16.5 8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.75V3.5M7.5 8 12 3.5 16.5 8'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>"};

register('upload', drawings);

export default drawings;
