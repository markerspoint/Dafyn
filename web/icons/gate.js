import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='4' width='3.5' height='16.5' rx='1.25'/><rect x='17.5' y='4' width='3.5' height='16.5' rx='1.25'/><path d='M6.5 9c3.5-2 7.5-2 11 0M6.5 17.5h11M9.25 8v9.5M12 7.25v10.25M14.75 8v9.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='4' width='3.5' height='16.5' rx='1.25'/><rect x='17.5' y='4' width='3.5' height='16.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 9c3.5-2 7.5-2 11 0M6.5 17.5h11M9.25 8v9.5M12 7.25v10.25M14.75 8v9.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3' y='4' width='3.5' height='16.5' rx='1.25'/><rect x='17.5' y='4' width='3.5' height='16.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='4' width='3.5' height='16.5' rx='1.25'/><rect x='17.5' y='4' width='3.5' height='16.5' rx='1.25'/><path d='M6.5 9c3.5-2 7.5-2 11 0M6.5 17.5h11M9.25 8v9.5M12 7.25v10.25M14.75 8v9.5'/></g>"};

register('gate', drawings);

export default drawings;
