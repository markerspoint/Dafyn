import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='7.25' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='7.25' width='4.75' height='8.25' rx='2'/><path d='M3.5 3.5h17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='7.25' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='7.25' width='4.75' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 3.5h17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.75' y='7.25' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='7.25' width='4.75' height='8.25' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='7.25' width='4.75' height='13.25' rx='2'/><rect x='13.5' y='7.25' width='4.75' height='8.25' rx='2'/><path d='M3.5 3.5h17'/></g>"};

register('align-top', drawings);

export default drawings;
