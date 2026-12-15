import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.5a6 6 0 0 1 12 0z'/><path d='M12 7.75L12 4.75M18.19 10.31L20.31 8.19M5.81 10.31L3.69 8.19M2.5 16.5h19M7 20.5h10'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.5a6 6 0 0 1 12 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.75L12 4.75M18.19 10.31L20.31 8.19M5.81 10.31L3.69 8.19M2.5 16.5h19M7 20.5h10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6 16.5a6 6 0 0 1 12 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 16.5a6 6 0 0 1 12 0z'/><path d='M12 7.75L12 4.75M18.19 10.31L20.31 8.19M5.81 10.31L3.69 8.19M2.5 16.5h19M7 20.5h10'/></g>"};

register('sun-rays', drawings);

export default drawings;
