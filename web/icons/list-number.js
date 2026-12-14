import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.25 6.25 3.75v6.5'/><path d='M3.75 15.5a1.85 1.85 0 0 1 3.7 0c0 .7-.4 1.25-.95 1.75L3.75 20.25h3.75'/><path d='M11 7h9M11 17.25h9'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.25 6.25 3.75v6.5' fill='none' stroke-width='3'/><path d='M3.75 15.5a1.85 1.85 0 0 1 3.7 0c0 .7-.4 1.25-.95 1.75L3.75 20.25h3.75' fill='none' stroke-width='3'/><path d='M11 7h9M11 17.25h9' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M4 5.25 6.25 3.75v6.5' fill='none' stroke-width='3'/><path d='M3.75 15.5a1.85 1.85 0 0 1 3.7 0c0 .7-.4 1.25-.95 1.75L3.75 20.25h3.75' fill='none' stroke-width='3'/><path d='M11 7h9M11 17.25h9' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.25 6.25 3.75v6.5'/><path d='M3.75 15.5a1.85 1.85 0 0 1 3.7 0c0 .7-.4 1.25-.95 1.75L3.75 20.25h3.75'/><path d='M11 7h9M11 17.25h9'/></g>"};

register('list-number', drawings);

export default drawings;
