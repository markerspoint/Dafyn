import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.12h12.63v3.4a6.31 6.31 0 0 1 -12.63 0z'/><path d='M9.33 3.5v4.61M14.67 3.5v4.61M12 17.83v2.67'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.12h12.63v3.4a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.33 3.5v4.61M14.67 3.5v4.61M12 17.83v2.67'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.69 8.12h12.63v3.4a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.12h12.63v3.4a6.31 6.31 0 0 1 -12.63 0z'/><path d='M9.33 3.5v4.61M14.67 3.5v4.61M12 17.83v2.67'/></g>"};

register('power-plug', drawings);

export default drawings;
