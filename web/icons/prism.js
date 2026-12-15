import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 5.45 15.68 18.54H4.19z'/><path d='M3.5 8.2L5.89 10.63M14.03 10.48L20.5 8.66M14.7 12.4L20.5 12.57M15.18 14.36L20.5 16.48'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 5.45 15.68 18.54H4.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.2L5.89 10.63M14.03 10.48L20.5 8.66M14.7 12.4L20.5 12.57M15.18 14.36L20.5 16.48'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.93 5.45 15.68 18.54H4.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 5.45 15.68 18.54H4.19z'/><path d='M3.5 8.2L5.89 10.63M14.03 10.48L20.5 8.66M14.7 12.4L20.5 12.57M15.18 14.36L20.5 16.48'/></g>"};

register('prism', drawings);

export default drawings;
