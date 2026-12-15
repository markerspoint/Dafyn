import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='17.45' rx='3.5' ry='2.75' transform='rotate(-20 12 17.45)'/><path d='M15.25 16.45V3.7'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='17.45' rx='3.5' ry='2.75' transform='rotate(-20 12 17.45)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 16.45V3.7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><ellipse cx='12' cy='17.45' rx='3.5' ry='2.75' transform='rotate(-20 12 17.45)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='17.45' rx='3.5' ry='2.75' transform='rotate(-20 12 17.45)'/><path d='M15.25 16.45V3.7'/></g>"};

register('note-quarter', drawings);

export default drawings;
