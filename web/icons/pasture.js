import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='5.5' width='3' height='12.5' rx='1.5'/><rect x='16.5' y='5.5' width='3' height='12.5' rx='1.5'/><path d='M7.5 9h9M7.5 13.5h9M3 20.5h18M11 20.5l-.75-2.5M13 20.5l.75-2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='5.5' width='3' height='12.5' rx='1.5'/><rect x='16.5' y='5.5' width='3' height='12.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 9h9M7.5 13.5h9M3 20.5h18M11 20.5l-.75-2.5M13 20.5l.75-2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4.5' y='5.5' width='3' height='12.5' rx='1.5'/><rect x='16.5' y='5.5' width='3' height='12.5' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='5.5' width='3' height='12.5' rx='1.5'/><rect x='16.5' y='5.5' width='3' height='12.5' rx='1.5'/><path d='M7.5 9h9M7.5 13.5h9M3 20.5h18M11 20.5l-.75-2.5M13 20.5l.75-2.5'/></g>"};

register('pasture', drawings);

export default drawings;
