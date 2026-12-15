import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/><path d='M3.25 17.75L9 12L12.75 15.75L18.75 9.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 17.75L9 12L12.75 15.75L18.75 9.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 7.15Q20.75 6.25 19.85 6.25L14.9 6.25Q14 6.25 14.64 6.89L20.11 12.36Q20.75 13 20.75 12.1Z'/><path d='M3.25 17.75L9 12L12.75 15.75L18.75 9.75'/></g>"};

register('trend-up', drawings);

export default drawings;
