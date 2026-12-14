import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 10.05Q20.75 9.5 20.04 8.95L15.71 5.55Q15 5 15 5.9L15 13.1Q15 14 15.71 13.45Z'/><path d='M15 9.5L9 9.5A4.5 4.5 0 0 0 4.5 14L4.5 20.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 10.05Q20.75 9.5 20.04 8.95L15.71 5.55Q15 5 15 5.9L15 13.1Q15 14 15.71 13.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 9.5L9 9.5A4.5 4.5 0 0 0 4.5 14L4.5 20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M20.04 10.05Q20.75 9.5 20.04 8.95L15.71 5.55Q15 5 15 5.9L15 13.1Q15 14 15.71 13.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 10.05Q20.75 9.5 20.04 8.95L15.71 5.55Q15 5 15 5.9L15 13.1Q15 14 15.71 13.45Z'/><path d='M15 9.5L9 9.5A4.5 4.5 0 0 0 4.5 14L4.5 20.5'/></g>"};

register('corner-up-right', drawings);

export default drawings;
