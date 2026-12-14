import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12.25' width='16' height='3.25' rx='1.625'/><rect x='10.5' y='2.25' width='3' height='4.75' rx='1.5'/><path d='M12 7v5.25'/><path d='M6 15.5v5M10 15.5v5M14 15.5v5M18 15.5v5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12.25' width='16' height='3.25' rx='1.625'/><rect x='10.5' y='2.25' width='3' height='4.75' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7v5.25'/><path d='M6 15.5v5M10 15.5v5M14 15.5v5M18 15.5v5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4' y='12.25' width='16' height='3.25' rx='1.625'/><rect x='10.5' y='2.25' width='3' height='4.75' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12.25' width='16' height='3.25' rx='1.625'/><rect x='10.5' y='2.25' width='3' height='4.75' rx='1.5'/><path d='M12 7v5.25'/><path d='M6 15.5v5M10 15.5v5M14 15.5v5M18 15.5v5'/></g>"};

register('rake', drawings);

export default drawings;
