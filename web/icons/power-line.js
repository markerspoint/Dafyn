import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/><path d='M12 3.5V21M9 21h6M5.5 6.5V4M18.5 6.5V4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5V21M9 21h6M5.5 6.5V4M18.5 6.5V4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='6.5' width='17.5' height='2' rx='1'/><rect x='7' y='12.5' width='10' height='2' rx='1'/><path d='M12 3.5V21M9 21h6M5.5 6.5V4M18.5 6.5V4'/></g>"};

register('power-line', drawings);

export default drawings;
