import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.16' y='4.25' width='13.68' height='3.88' rx='1.94'/><path d='M6.99 8.12V19.75M17.01 8.12V19.75M6.99 13.6h10.03M5.39 19.75h3.19M15.42 19.75h3.19'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.16' y='4.25' width='13.68' height='3.88' rx='1.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 8.12V19.75M17.01 8.12V19.75M6.99 13.6h10.03M5.39 19.75h3.19M15.42 19.75h3.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.16' y='4.25' width='13.68' height='3.88' rx='1.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.16' y='4.25' width='13.68' height='3.88' rx='1.94'/><path d='M6.99 8.12V19.75M17.01 8.12V19.75M6.99 13.6h10.03M5.39 19.75h3.19M15.42 19.75h3.19'/></g>"};

register('walker', drawings);

export default drawings;
