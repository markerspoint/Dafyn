import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5 11.1 4.15a1.8 1.8 0 0 1 1.8 0l7.6 4.35v1.25h-17z'/><rect x='3' y='18.25' width='18' height='2.75' rx='1.375'/><path d='M6.25 12.5v3M10.25 12.5v3M13.75 12.5v3M17.75 12.5v3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5 11.1 4.15a1.8 1.8 0 0 1 1.8 0l7.6 4.35v1.25h-17z'/><rect x='3' y='18.25' width='18' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 12.5v3M10.25 12.5v3M13.75 12.5v3M17.75 12.5v3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3.5 8.5 11.1 4.15a1.8 1.8 0 0 1 1.8 0l7.6 4.35v1.25h-17z'/><rect x='3' y='18.25' width='18' height='2.75' rx='1.375'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5 11.1 4.15a1.8 1.8 0 0 1 1.8 0l7.6 4.35v1.25h-17z'/><rect x='3' y='18.25' width='18' height='2.75' rx='1.375'/><path d='M6.25 12.5v3M10.25 12.5v3M13.75 12.5v3M17.75 12.5v3'/></g>"};

register('library', drawings);

export default drawings;
