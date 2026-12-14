import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.03 9.29Q20.75 8.75 20.03 8.21L15.47 4.79Q14.75 4.25 14.75 5.15L14.75 12.35Q14.75 13.25 15.47 12.71Z'/><path d='M14.75 8.75C10.25 8.75 3.5 10.75 3.5 20'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.03 9.29Q20.75 8.75 20.03 8.21L15.47 4.79Q14.75 4.25 14.75 5.15L14.75 12.35Q14.75 13.25 15.47 12.71Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.75 8.75C10.25 8.75 3.5 10.75 3.5 20'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M20.03 9.29Q20.75 8.75 20.03 8.21L15.47 4.79Q14.75 4.25 14.75 5.15L14.75 12.35Q14.75 13.25 15.47 12.71Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.03 9.29Q20.75 8.75 20.03 8.21L15.47 4.79Q14.75 4.25 14.75 5.15L14.75 12.35Q14.75 13.25 15.47 12.71Z'/><path d='M14.75 8.75C10.25 8.75 3.5 10.75 3.5 20'/></g>"};

register('forward', drawings);

export default drawings;
