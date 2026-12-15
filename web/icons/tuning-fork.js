import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5V9.5a3.5 3.5 0 0 0 7 0V3.5M12 13v1.75'/><rect x='10.75' y='14.75' width='2.5' height='6.25' rx='1.25'/><path d='M4.5 5a6 6 0 0 0 0 5M19.5 5a6 6 0 0 1 0 5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.75' y='14.75' width='2.5' height='6.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5V9.5a3.5 3.5 0 0 0 7 0V3.5M12 13v1.75'/><path d='M4.5 5a6 6 0 0 0 0 5M19.5 5a6 6 0 0 1 0 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.75' y='14.75' width='2.5' height='6.25' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.5V9.5a3.5 3.5 0 0 0 7 0V3.5M12 13v1.75'/><rect x='10.75' y='14.75' width='2.5' height='6.25' rx='1.25'/><path d='M4.5 5a6 6 0 0 0 0 5M19.5 5a6 6 0 0 1 0 5'/></g>"};

register('tuning-fork', drawings);

export default drawings;
