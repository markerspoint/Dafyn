import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 9.55Q3.25 9 3.96 8.45L8.29 5.05Q9 4.5 9 5.4L9 12.6Q9 13.5 8.29 12.95Z'/><path d='M9 9L12.5 9A8 8 0 0 1 20.5 17L20.5 19.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 9.55Q3.25 9 3.96 8.45L8.29 5.05Q9 4.5 9 5.4L9 12.6Q9 13.5 8.29 12.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 9L12.5 9A8 8 0 0 1 20.5 17L20.5 19.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.96 9.55Q3.25 9 3.96 8.45L8.29 5.05Q9 4.5 9 5.4L9 12.6Q9 13.5 8.29 12.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 9.55Q3.25 9 3.96 8.45L8.29 5.05Q9 4.5 9 5.4L9 12.6Q9 13.5 8.29 12.95Z'/><path d='M9 9L12.5 9A8 8 0 0 1 20.5 17L20.5 19.75'/></g>"};

register('reply', drawings);

export default drawings;
