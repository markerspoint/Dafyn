import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.71 6.9 3.14 12 7.71 17.1M16.29 6.9 20.86 12 16.29 17.1M13.61 4.75l-3.22 14.49'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 7.25 3.75 12 8 16.75M16 7.25 20.25 12 16 16.75M13.5 5.25l-3 13.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.71 6.9 3.14 12 7.71 17.1M16.29 6.9 20.86 12 16.29 17.1M13.61 4.75l-3.22 14.49' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.71 6.9 3.14 12 7.71 17.1M16.29 6.9 20.86 12 16.29 17.1M13.61 4.75l-3.22 14.49'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 7.25 3.75 12 8 16.75M16 7.25 20.25 12 16 16.75M13.5 5.25l-3 13.5' fill='none' stroke-width='3'/></g>"};

register('code', drawings);

export default drawings;
