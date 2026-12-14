import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 17h18l-1.6 2.75a2.5 2.5 0 0 1-2.15 1.25H6.75a2.5 2.5 0 0 1-2.15-1.25z'/><path d='M12.75 3.25v11.5H19z'/><path d='M10.25 6.75v8H5z'/><path d='M12.75 14.75V17'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 17h18l-1.6 2.75a2.5 2.5 0 0 1-2.15 1.25H6.75a2.5 2.5 0 0 1-2.15-1.25z'/><path d='M12.75 3.25v11.5H19z'/><path d='M10.25 6.75v8H5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 14.75V17'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3 17h18l-1.6 2.75a2.5 2.5 0 0 1-2.15 1.25H6.75a2.5 2.5 0 0 1-2.15-1.25z'/><path d='M12.75 3.25v11.5H19z'/><path d='M10.25 6.75v8H5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 17h18l-1.6 2.75a2.5 2.5 0 0 1-2.15 1.25H6.75a2.5 2.5 0 0 1-2.15-1.25z'/><path d='M12.75 3.25v11.5H19z'/><path d='M10.25 6.75v8H5z'/><path d='M12.75 14.75V17'/></g>"};

register('sailing', drawings);

export default drawings;
