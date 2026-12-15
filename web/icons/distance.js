import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5 3.75 12l3.5 3.5M16.75 8.5l3.5 3.5-3.5 3.5M4.5 12h15'/><path d='M12 4.5v2M12 17.5v2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5 3.75 12l3.5 3.5zM16.75 8.5l3.5 3.5-3.5 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 12h12'/><path d='M12 4.5v2M12 17.5v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 8.5 3.75 12l3.5 3.5zM16.75 8.5l3.5 3.5-3.5 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5 3.75 12l3.5 3.5M16.75 8.5l3.5 3.5-3.5 3.5M4.5 12h15'/><path d='M12 4.5v2M12 17.5v2'/></g>"};

register('distance', drawings);

export default drawings;
