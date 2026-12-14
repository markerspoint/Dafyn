import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 7.25 8.75H9.5L5.25 14H8L4 19H20L16 14H18.75L14.5 8.75H16.75Z'/><path d='M12 19v2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 7.25 8.75H9.5L5.25 14H8L4 19H20L16 14H18.75L14.5 8.75H16.75Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19v2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 2.75 7.25 8.75H9.5L5.25 14H8L4 19H20L16 14H18.75L14.5 8.75H16.75Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75 7.25 8.75H9.5L5.25 14H8L4 19H20L16 14H18.75L14.5 8.75H16.75Z'/><path d='M12 19v2.5'/></g>"};

register('tree-pine', drawings);

export default drawings;
