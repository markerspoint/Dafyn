import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 19.5a5.5 5.5 0 0 1 11 0'/><path d='M2.75 19.5h18.5'/><path d='M3.5 14.25l1.75 1M20.5 14.25l-1.75 1'/><path d='M12 3.25v7.5M9.25 8 12 10.75 14.75 8'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 19.5a5.5 5.5 0 0 1 11 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 19.5h18.5'/><path d='M3.5 14.25l1.75 1M20.5 14.25l-1.75 1'/><path d='M12 3.25v7.5M9.25 8 12 10.75 14.75 8'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 19.5a5.5 5.5 0 0 1 11 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 19.5a5.5 5.5 0 0 1 11 0'/><path d='M2.75 19.5h18.5'/><path d='M3.5 14.25l1.75 1M20.5 14.25l-1.75 1'/><path d='M12 3.25v7.5M9.25 8 12 10.75 14.75 8'/></g>"};

register('sunset', drawings);

export default drawings;
