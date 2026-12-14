import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5' fill='none' stroke-width='2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5' fill='none' stroke-width='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.75' cy='12' r='3.25'/><path d='M12.5 7.25h7.75M12.5 12h7.75M12.5 16.75h5'/></g>"};

register('breakpoint', drawings);

export default drawings;
