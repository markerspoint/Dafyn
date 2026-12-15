import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 7.42 12 9.65l2.24 -2.24'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 7.42 12 9.65l2.24 -2.24'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.08 19.27a4.92 4.92 0 0 1 9.84 0z'/><path d='M6.01 15.25l-1.16 -0.67M17.99 15.25l1.16 -0.67M3.5 19.27h17'/><path d='M12 4.73v4.92M9.76 7.42 12 9.65l2.24 -2.24'/></g>"};

register('sunset-sky', drawings);

export default drawings;
