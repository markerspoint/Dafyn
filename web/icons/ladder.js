import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.75' y='2.5' width='3.5' height='19' rx='1.75'/><rect x='15.75' y='2.5' width='3.5' height='19' rx='1.75'/><path d='M8.25 7.5h7.5M8.25 12h7.5M8.25 16.5h7.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.75' y='2.5' width='3.5' height='19' rx='1.75'/><rect x='15.75' y='2.5' width='3.5' height='19' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 7.5h7.5M8.25 12h7.5M8.25 16.5h7.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='4.75' y='2.5' width='3.5' height='19' rx='1.75'/><rect x='15.75' y='2.5' width='3.5' height='19' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.75' y='2.5' width='3.5' height='19' rx='1.75'/><rect x='15.75' y='2.5' width='3.5' height='19' rx='1.75'/><path d='M8.25 7.5h7.5M8.25 12h7.5M8.25 16.5h7.5'/></g>"};

register('ladder', drawings);

export default drawings;
