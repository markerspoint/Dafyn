import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.87 20.5 10.18 17.34 20.14H6.66L3.5 10.18z'/><path d='M12 8 16.61 11.15 14.67 16.5H9.09L7.63 11.64z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8 16.61 11.15 14.67 16.5H9.09L7.63 11.64z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.87 20.5 10.18 17.34 20.14H6.66L3.5 10.18z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8 16.61 11.15 14.67 16.5H9.09L7.63 11.64z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.87 20.5 10.18 17.34 20.14H6.66L3.5 10.18z'/><path d='M12 8 16.61 11.15 14.67 16.5H9.09L7.63 11.64z'/></g>"};

register('chart-radar', drawings);

export default drawings;
