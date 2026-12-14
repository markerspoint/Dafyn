import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/><path d='M8 17.5l-.5 1M12.5 17.5l-.5 1M17 17.5l-.5 1M10 20.5l-.5 1M14.5 20.5l-.5 1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 17.5l-.5 1M12.5 17.5l-.5 1M17 17.5l-.5 1M10 20.5l-.5 1M14.5 20.5l-.5 1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.75 14.5H16.75A3.75 3.75 0 1 0 15.95 7.09A4.75 4.75 0 0 0 6.51 8.01A3.25 3.25 0 0 0 6.75 14.5z'/><path d='M8 17.5l-.5 1M12.5 17.5l-.5 1M17 17.5l-.5 1M10 20.5l-.5 1M14.5 20.5l-.5 1'/></g>"};

register('drizzle', drawings);

export default drawings;
