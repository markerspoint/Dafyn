import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/><path d='M15 9L11.5 9A8 8 0 0 0 3.5 17L3.5 19.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 9L11.5 9A8 8 0 0 0 3.5 17L3.5 19.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/><path d='M15 9L11.5 9A8 8 0 0 0 3.5 17L3.5 19.75'/></g>"};

register('forward', drawings);

export default drawings;
