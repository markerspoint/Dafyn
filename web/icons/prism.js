import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 4.5 15.75 18.75H3.25z'/><path d='M2.50 7.50L5.10 10.14M13.96 9.98L21.00 8.00M14.69 12.06L21.00 12.25M15.21 14.20L21.00 16.50'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 4.5 15.75 18.75H3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.50 7.50L5.10 10.14M13.96 9.98L21.00 8.00M14.69 12.06L21.00 12.25M15.21 14.20L21.00 16.50'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 4.5 15.75 18.75H3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 4.5 15.75 18.75H3.25z'/><path d='M2.50 7.50L5.10 10.14M13.96 9.98L21.00 8.00M14.69 12.06L21.00 12.25M15.21 14.20L21.00 16.50'/></g>"};

register('prism', drawings);

export default drawings;
