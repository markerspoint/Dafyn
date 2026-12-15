import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='5.5' width='5' height='13' rx='2.25'/><rect x='15.75' y='5.5' width='5' height='13' rx='2.25'/><path d='M8.25 12h7.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='5.5' width='5' height='13' rx='2.25'/><rect x='15.75' y='5.5' width='5' height='13' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 12h7.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.25' y='5.5' width='5' height='13' rx='2.25'/><rect x='15.75' y='5.5' width='5' height='13' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='5.5' width='5' height='13' rx='2.25'/><rect x='15.75' y='5.5' width='5' height='13' rx='2.25'/><path d='M8.25 12h7.5'/></g>"};

register('fitness', drawings);

export default drawings;
