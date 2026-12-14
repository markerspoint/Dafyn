import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/><path d='M10 20.25c.5.6 1.2 1 2 1s1.5-.4 2-1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.25c.5.6 1.2 1 2 1s1.5-.4 2-1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10a6 6 0 0 1 12 0v3.25c0 1 .4 1.9 1.1 2.6l.4.4c.5.5.15 1.25-.55 1.25H5.05c-.7 0-1.05-.75-.55-1.25l.4-.4A3.7 3.7 0 0 0 6 13.25z'/><path d='M10 20.25c.5.6 1.2 1 2 1s1.5-.4 2-1'/></g>"};

register('bell', drawings);

export default drawings;
