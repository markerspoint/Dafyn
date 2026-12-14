import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5'/><rect x='3.25' y='13.5' width='5.25' height='7' rx='2.25'/><rect x='15.5' y='13.5' width='5.25' height='7' rx='2.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.25' y='13.5' width='5.25' height='7' rx='2.25'/><rect x='15.5' y='13.5' width='5.25' height='7' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='3.25' y='13.5' width='5.25' height='7' rx='2.25'/><rect x='15.5' y='13.5' width='5.25' height='7' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5'/><rect x='3.25' y='13.5' width='5.25' height='7' rx='2.25'/><rect x='15.5' y='13.5' width='5.25' height='7' rx='2.25'/></g>"};

register('headphones', drawings);

export default drawings;
