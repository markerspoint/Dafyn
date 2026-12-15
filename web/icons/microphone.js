import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.5' width='7' height='11.5' rx='3.5'/><path d='M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5M9 21h6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.5' width='7' height='11.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5M9 21h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.5' y='2.5' width='7' height='11.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.5' y='2.5' width='7' height='11.5' rx='3.5'/><path d='M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3.5M9 21h6'/></g>"};

register('microphone', drawings);

export default drawings;
