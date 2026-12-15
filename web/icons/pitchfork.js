import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/><path d='M7.41 3.5v5.05a4.59 4.59 0 0 0 9.19 0v-5.05M12 3.5v11.49'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.41 3.5v5.05a4.59 4.59 0 0 0 9.19 0v-5.05M12 3.5v11.49'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.39' y='14.99' width='3.22' height='5.51' rx='1.61'/><path d='M7.41 3.5v5.05a4.59 4.59 0 0 0 9.19 0v-5.05M12 3.5v11.49'/></g>"};

register('pitchfork', drawings);

export default drawings;
