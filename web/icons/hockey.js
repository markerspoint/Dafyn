import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61'/><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.67 3.86 10.58 16.61'/><rect x='3.5' y='16.61' width='8.03' height='3.54' rx='1.77'/><rect x='15.31' y='16.61' width='5.19' height='3.54' rx='1.65'/></g>"};

register('hockey', drawings);

export default drawings;
