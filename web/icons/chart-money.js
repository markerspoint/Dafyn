import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.5' width='4' height='5' rx='1.5'/><rect x='10' y='12' width='4' height='8.5' rx='1.5'/><rect x='16.5' y='7.5' width='4' height='13' rx='1.5'/><circle cx='6.5' cy='7' r='3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.5' width='4' height='5' rx='1.5'/><rect x='10' y='12' width='4' height='8.5' rx='1.5'/><rect x='16.5' y='7.5' width='4' height='13' rx='1.5'/><circle cx='6.5' cy='7' r='3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><rect x='3.5' y='15.5' width='4' height='5' rx='1.5'/><rect x='10' y='12' width='4' height='8.5' rx='1.5'/><rect x='16.5' y='7.5' width='4' height='13' rx='1.5'/><circle cx='6.5' cy='7' r='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.5' width='4' height='5' rx='1.5'/><rect x='10' y='12' width='4' height='8.5' rx='1.5'/><rect x='16.5' y='7.5' width='4' height='13' rx='1.5'/><circle cx='6.5' cy='7' r='3.5'/></g>"};

register('chart-money', drawings);

export default drawings;
