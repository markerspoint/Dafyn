import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='13.5' width='5' height='7' rx='1.75'/><rect x='12' y='10.5' width='5' height='10' rx='1.75'/><path d='M14.5 3.5h5.5l-1.75 2.5L20 8.5h-5.5z'/><path d='M14.5 10.5v-7'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='13.5' width='5' height='7' rx='1.75'/><rect x='12' y='10.5' width='5' height='10' rx='1.75'/><path d='M14.5 3.5h5.5l-1.75 2.5L20 8.5h-5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 10.5v-7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='4' y='13.5' width='5' height='7' rx='1.75'/><rect x='12' y='10.5' width='5' height='10' rx='1.75'/><path d='M14.5 3.5h5.5l-1.75 2.5L20 8.5h-5.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='13.5' width='5' height='7' rx='1.75'/><rect x='12' y='10.5' width='5' height='10' rx='1.75'/><path d='M14.5 3.5h5.5l-1.75 2.5L20 8.5h-5.5z'/><path d='M14.5 10.5v-7'/></g>"};

register('kpi', drawings);

export default drawings;
