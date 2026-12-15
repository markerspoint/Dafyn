import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13C12 9 9 6.5 4 6.5c0 4 3 6.5 8 6.5z'/><path d='M12 10.5C12 6.5 14.75 3.5 20 3.5c0 4-2.75 7-8 7z'/><path d='M12 21V10.5M5.5 21h13'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13C12 9 9 6.5 4 6.5c0 4 3 6.5 8 6.5z'/><path d='M12 10.5C12 6.5 14.75 3.5 20 3.5c0 4-2.75 7-8 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 21V10.5M5.5 21h13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 13C12 9 9 6.5 4 6.5c0 4 3 6.5 8 6.5z'/><path d='M12 10.5C12 6.5 14.75 3.5 20 3.5c0 4-2.75 7-8 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13C12 9 9 6.5 4 6.5c0 4 3 6.5 8 6.5z'/><path d='M12 10.5C12 6.5 14.75 3.5 20 3.5c0 4-2.75 7-8 7z'/><path d='M12 21V10.5M5.5 21h13'/></g>"};

register('seedling', drawings);

export default drawings;
