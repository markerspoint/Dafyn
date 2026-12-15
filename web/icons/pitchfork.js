import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.25' y='15.25' width='3.5' height='6' rx='1.75'/><path d='M7 2.75v5.5a5 5 0 0 0 10 0v-5.5M12 2.75v12.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.25' y='15.25' width='3.5' height='6' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.75v5.5a5 5 0 0 0 10 0v-5.5M12 2.75v12.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.25' y='15.25' width='3.5' height='6' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.25' y='15.25' width='3.5' height='6' rx='1.75'/><path d='M7 2.75v5.5a5 5 0 0 0 10 0v-5.5M12 2.75v12.5'/></g>"};

register('pitchfork', drawings);

export default drawings;
