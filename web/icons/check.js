import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.13L9.5 17.38L19.75 6.63'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.26 13.12L9.52 19.38L20.76 7.6L18.74 5.66L9.48 15.38L5.24 11.14z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.26 13.12L9.52 19.38L20.76 7.6L18.74 5.66L9.48 15.38L5.24 11.14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 12.13L9.5 17.38L19.75 6.63'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.26 13.12L9.52 19.38L20.76 7.6L18.74 5.66L9.48 15.38L5.24 11.14z'/></g>"};

register('check', drawings);

export default drawings;
