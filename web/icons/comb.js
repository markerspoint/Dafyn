import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.14' width='17' height='5.05' rx='2.07'/><path d='M6.26 11.19v6.66M9.47 11.19v6.66M12.69 11.19v6.66M15.91 11.19v6.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.14' width='17' height='5.05' rx='2.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 11.19v6.66M9.47 11.19v6.66M12.69 11.19v6.66M15.91 11.19v6.66'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.14' width='17' height='5.05' rx='2.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.14' width='17' height='5.05' rx='2.07'/><path d='M6.26 11.19v6.66M9.47 11.19v6.66M12.69 11.19v6.66M15.91 11.19v6.66'/></g>"};

register('comb', drawings);

export default drawings;
