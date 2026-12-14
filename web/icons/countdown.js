import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5A8.5 8.5 0 1 1 3.5 12H12z'/><path d='M4.64 7.75h.01M7.75 4.64h.01'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5A8.5 8.5 0 1 1 3.5 12H12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.64 7.75h.01M7.75 4.64h.01'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 3.5A8.5 8.5 0 1 1 3.5 12H12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5A8.5 8.5 0 1 1 3.5 12H12z'/><path d='M4.64 7.75h.01M7.75 4.64h.01'/></g>"};

register('countdown', drawings);

export default drawings;
