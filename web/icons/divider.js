import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><path d='M3.5 12h17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><rect x='3.5' y='11.29' width='17' height='1.42' rx='0.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><rect x='3.5' y='11.29' width='17' height='1.42' rx='0.71'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.39' y='3.74' width='13.22' height='5.19' rx='2.12'/><rect x='5.39' y='15.07' width='13.22' height='5.19' rx='2.12'/><path d='M3.5 12h17'/></g>"};

register('divider', drawings);

export default drawings;
