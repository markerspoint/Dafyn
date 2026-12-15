import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.04' y='6.99' width='5.93' height='10.03' rx='2.05'/><path d='M4.25 4.25v15.5M19.75 4.25v15.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.04' y='6.99' width='5.93' height='10.03' rx='2.05'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 4.25v15.5M19.75 4.25v15.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.04' y='6.99' width='5.93' height='10.03' rx='2.05'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.04' y='6.99' width='5.93' height='10.03' rx='2.05'/><path d='M4.25 4.25v15.5M19.75 4.25v15.5'/></g>"};

register('distribute-horizontal', drawings);

export default drawings;
