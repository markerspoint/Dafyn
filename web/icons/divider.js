import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.25' width='14' height='5.5' rx='2.25'/><rect x='5' y='15.25' width='14' height='5.5' rx='2.25'/><path d='M3 12h18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.25' width='14' height='5.5' rx='2.25'/><rect x='5' y='15.25' width='14' height='5.5' rx='2.25'/><rect x='3' y='11.25' width='18' height='1.5' rx='0.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='3.25' width='14' height='5.5' rx='2.25'/><rect x='5' y='15.25' width='14' height='5.5' rx='2.25'/><rect x='3' y='11.25' width='18' height='1.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='3.25' width='14' height='5.5' rx='2.25'/><rect x='5' y='15.25' width='14' height='5.5' rx='2.25'/><path d='M3 12h18'/></g>"};

register('divider', drawings);

export default drawings;
