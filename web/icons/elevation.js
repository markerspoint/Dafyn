import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 20.5l5-6.75 3 3.25 3.75-5.5 5.75 9z'/><path d='M18.75 9.25V3.5M16.5 5.75l2.25-2.25L21 5.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 20.5l5-6.75 3 3.25 3.75-5.5 5.75 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.75 9.25V3.5M16.5 5.75l2.25-2.25L21 5.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 20.5l5-6.75 3 3.25 3.75-5.5 5.75 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 20.5l5-6.75 3 3.25 3.75-5.5 5.75 9z'/><path d='M18.75 9.25V3.5M16.5 5.75l2.25-2.25L21 5.75'/></g>"};

register('elevation', drawings);

export default drawings;
