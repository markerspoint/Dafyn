import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>"};

register('caret-down', drawings);

export default drawings;
