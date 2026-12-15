import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.69' width='4.86' height='12.63' rx='2.19'/><rect x='15.64' y='5.69' width='4.86' height='12.63' rx='2.19'/><path d='M8.36 12h7.29'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.69' width='4.86' height='12.63' rx='2.19'/><rect x='15.64' y='5.69' width='4.86' height='12.63' rx='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 12h7.29'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.69' width='4.86' height='12.63' rx='2.19'/><rect x='15.64' y='5.69' width='4.86' height='12.63' rx='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.69' width='4.86' height='12.63' rx='2.19'/><rect x='15.64' y='5.69' width='4.86' height='12.63' rx='2.19'/><path d='M8.36 12h7.29'/></g>"};

register('fitness', drawings);

export default drawings;
