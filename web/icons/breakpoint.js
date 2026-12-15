import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='12' r='3.49'/><path d='M12.54 6.9h8.32M12.54 12h8.32M12.54 17.1h5.37'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.36' cy='12' r='3.49'/><path d='M12.54 6.9h8.32M12.54 12h8.32M12.54 17.1h5.37' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.36' cy='12' r='3.49'/><path d='M12.54 6.9h8.32M12.54 12h8.32M12.54 17.1h5.37'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5' fill='none' stroke-width='2.75'/></g>"};

register('breakpoint', drawings);

export default drawings;
