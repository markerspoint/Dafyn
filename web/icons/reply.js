import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/><path d='M9.2 8.46C13.7 8.46 20.45 10.46 20.45 19.71'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.2 8.46C13.7 8.46 20.45 10.46 20.45 19.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/><path d='M9.2 8.46C13.7 8.46 20.45 10.46 20.45 19.71'/></g>"};

register('reply', drawings);

export default drawings;
