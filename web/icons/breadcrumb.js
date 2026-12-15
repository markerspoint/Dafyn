import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 8.24h6.71l3.49 3.76-3.49 3.76H3.14z'/><path d='M12.81 8.24h4.83l3.22 3.76-3.22 3.76H12.81l3.22 -3.76z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.14 8.24h6.71l3.49 3.76-3.49 3.76H3.14z'/><path d='M12.81 8.24h4.83l3.22 3.76-3.22 3.76H12.81l3.22 -3.76z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.14 8.24h6.71l3.49 3.76-3.49 3.76H3.14z'/><path d='M12.81 8.24h4.83l3.22 3.76-3.22 3.76H12.81l3.22 -3.76z'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g>"};

register('breadcrumb', drawings);

export default drawings;
