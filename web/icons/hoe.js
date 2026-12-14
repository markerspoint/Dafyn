import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 14.75h6.5v4a1.75 1.75 0 0 1-1.75 1.75H6.75a1.25 1.25 0 0 1-.95-2.05z'/><rect x='13.25' y='2.25' width='3' height='4.75' rx='1.5'/><path d='M14.75 7v7.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 14.75h6.5v4a1.75 1.75 0 0 1-1.75 1.75H6.75a1.25 1.25 0 0 1-.95-2.05z'/><rect x='13.25' y='2.25' width='3' height='4.75' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 7v7.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M8.5 14.75h6.5v4a1.75 1.75 0 0 1-1.75 1.75H6.75a1.25 1.25 0 0 1-.95-2.05z'/><rect x='13.25' y='2.25' width='3' height='4.75' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 14.75h6.5v4a1.75 1.75 0 0 1-1.75 1.75H6.75a1.25 1.25 0 0 1-.95-2.05z'/><rect x='13.25' y='2.25' width='3' height='4.75' rx='1.5'/><path d='M14.75 7v7.75'/></g>"};

register('hoe', drawings);

export default drawings;
