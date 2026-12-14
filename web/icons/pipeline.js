import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='14' y='14' width='6.5' height='6.5' rx='2.25'/><path d='M10 6.75h4.5a2.75 2.75 0 0 1 2.75 2.75v1.25M14.75 9.25l2.5 2.5 2.5-2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='14' y='14' width='6.5' height='6.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 6.75h4.5a2.75 2.75 0 0 1 2.75 2.75v1.25M14.75 9.25l2.5 2.5 2.5-2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='14' y='14' width='6.5' height='6.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='14' y='14' width='6.5' height='6.5' rx='2.25'/><path d='M10 6.75h4.5a2.75 2.75 0 0 1 2.75 2.75v1.25M14.75 9.25l2.5 2.5 2.5-2.5'/></g>"};

register('pipeline', drawings);

export default drawings;
