import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.5' width='14.5' height='8' rx='3' transform='rotate(15 9.75 8.5)'/><rect x='19.5' y='13' width='2' height='8' rx='1'/><path d='M13.5 14.25v3.5h6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.5' width='14.5' height='8' rx='3' transform='rotate(15 9.75 8.5)'/><rect x='19.5' y='13' width='2' height='8' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 14.25v3.5h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='2.5' y='4.5' width='14.5' height='8' rx='3' transform='rotate(15 9.75 8.5)'/><rect x='19.5' y='13' width='2' height='8' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.5' width='14.5' height='8' rx='3' transform='rotate(15 9.75 8.5)'/><rect x='19.5' y='13' width='2' height='8' rx='1'/><path d='M13.5 14.25v3.5h6'/></g>"};

register('cctv', drawings);

export default drawings;
