import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7' height='7' rx='2.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='2.5'/><path d='M15.5 3.5h1a4 4 0 0 1 4 4v1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7' height='7' rx='2.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 3.5h1a4 4 0 0 1 4 4v1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='7' height='7' rx='2.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='7' height='7' rx='2.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='2.5'/><path d='M15.5 3.5h1a4 4 0 0 1 4 4v1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/></g>"};

register('ungroup', drawings);

export default drawings;
