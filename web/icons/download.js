import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v11.25M7.5 10.25 12 14.75l4.5-4.5'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 10.25h9L12 14.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v8'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 10.25h9L12 14.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v11.25M7.5 10.25 12 14.75l4.5-4.5'/><path d='M3.75 14.5v2a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-2'/></g>"};

register('download', drawings);

export default drawings;
