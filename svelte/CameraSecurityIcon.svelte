<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.61' y='4.79' width='12.61' height='7.21' rx='2.7' transform='rotate(15 9.91 8.4)'/><rect x='18.02' y='13.13' width='2.48' height='6.98' rx='1.24'/><path d='M11.94 13.58v1.58a2.03 2.03 0 0 0 2.03 2.03h4.05'/><circle cx='6.99' cy='8.4' r='0.99' fill='currentColor' stroke='none' transform='rotate(15 9.91 8.4)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.99' cy='8.4' r='1.35' fill='black' stroke='none' transform='rotate(15 9.91 8.4)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.61' y='4.79' width='12.61' height='7.21' rx='2.7' transform='rotate(15 9.91 8.4)'/><rect x='18.02' y='13.13' width='2.48' height='6.98' rx='1.24'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.94 13.58v1.58a2.03 2.03 0 0 0 2.03 2.03h4.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.61' y='4.79' width='12.61' height='7.21' rx='2.7' transform='rotate(15 9.91 8.4)'/><rect x='18.02' y='13.13' width='2.48' height='6.98' rx='1.24'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.61' y='4.79' width='12.61' height='7.21' rx='2.7' transform='rotate(15 9.91 8.4)'/><rect x='18.02' y='13.13' width='2.48' height='6.98' rx='1.24'/><path d='M11.94 13.58v1.58a2.03 2.03 0 0 0 2.03 2.03h4.05'/><circle cx='6.99' cy='8.4' r='0.99' fill='currentColor' stroke='none' transform='rotate(15 9.91 8.4)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
