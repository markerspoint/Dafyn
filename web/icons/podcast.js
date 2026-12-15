import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.5' r='2.25'/><path d='M12 15.5v5.25'/><path d='M8.46 14.04a5 5 0 1 1 7.08 0'/><path d='M5.99 16.51a8.5 8.5 0 1 1 12.02 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.5' r='2.25'/><path d='M10.75 15.5h2.5v5.25h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.46 14.04a5 5 0 1 1 7.08 0'/><path d='M5.99 16.51a8.5 8.5 0 1 1 12.02 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='10.5' r='2.25'/><path d='M10.75 15.5h2.5v5.25h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.5' r='2.25'/><path d='M12 15.5v5.25'/><path d='M8.46 14.04a5 5 0 1 1 7.08 0'/><path d='M5.99 16.51a8.5 8.5 0 1 1 12.02 0'/></g>"};

register('podcast', drawings);

export default drawings;
