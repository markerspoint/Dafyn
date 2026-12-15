import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/><path d='M9.09 3.5v3.89M14.91 3.5v3.89M12 17.1v3.4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.09 3.5v3.89M14.91 3.5v3.89M12 17.1v3.4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 8.85a1.46 1.46 0 0 1 1.46 -1.46h9.71A1.46 1.46 0 0 1 18.31 8.85v1.94a6.31 6.31 0 0 1 -12.63 0z'/><path d='M9.09 3.5v3.89M14.91 3.5v3.89M12 17.1v3.4'/></g>"};

register('plugin', drawings);

export default drawings;
