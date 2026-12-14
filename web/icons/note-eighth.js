import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/><path d='M11.5 16.5V4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 16.5V4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='8.5' cy='17.25' rx='3.25' ry='2.5' transform='rotate(-20 8.5 17.25)'/><path d='M11.5 4C12 6.75 16.5 7.25 16 11.75C15.5 9.75 13.5 9.25 11.5 9z'/><path d='M11.5 16.5V4'/></g>"};

register('note-eighth', drawings);

export default drawings;
