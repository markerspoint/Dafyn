import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10' cy='17.25' rx='3.5' ry='2.75' transform='rotate(-20 10 17.25)'/><path d='M13.25 16.25V3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10' cy='17.25' rx='3.5' ry='2.75' transform='rotate(-20 10 17.25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 16.25V3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='10' cy='17.25' rx='3.5' ry='2.75' transform='rotate(-20 10 17.25)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='10' cy='17.25' rx='3.5' ry='2.75' transform='rotate(-20 10 17.25)'/><path d='M13.25 16.25V3.5'/></g>"};

register('note-quarter', drawings);

export default drawings;
