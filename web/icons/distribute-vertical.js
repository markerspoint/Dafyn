import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.99' y='9.04' width='10.03' height='5.93' rx='2.05'/><path d='M4.25 4.25h15.5M4.25 19.75h15.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.99' y='9.04' width='10.03' height='5.93' rx='2.05'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 4.25h15.5M4.25 19.75h15.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.99' y='9.04' width='10.03' height='5.93' rx='2.05'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.99' y='9.04' width='10.03' height='5.93' rx='2.05'/><path d='M4.25 4.25h15.5M4.25 19.75h15.5'/></g>"};

register('distribute-vertical', drawings);

export default drawings;
