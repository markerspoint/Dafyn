import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='8.25' r='4.75'/><path d='M7.5 13v7.5'/><path d='M12.5 12.25h8M12.5 15.75h8M13.5 15.75v4.5M19.5 15.75v4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='8.25' r='4.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 13v7.5'/><path d='M12.5 12.25h8M12.5 15.75h8M13.5 15.75v4.5M19.5 15.75v4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='7.5' cy='8.25' r='4.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='8.25' r='4.75'/><path d='M7.5 13v7.5'/><path d='M12.5 12.25h8M12.5 15.75h8M13.5 15.75v4.5M19.5 15.75v4.5'/></g>"};

register('park', drawings);

export default drawings;
