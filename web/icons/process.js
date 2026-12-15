import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>"};

register('process', drawings);

export default drawings;
