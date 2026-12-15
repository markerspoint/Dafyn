import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>", "color": "<g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.6 4.9L17.34 10.85Q19.22 12 17.34 13.15L7.6 19.1Q5.72 20.25 5.72 18.05L5.72 5.95Q5.72 3.75 7.6 4.9z'/></g>"};

register('play', drawings);

export default drawings;
