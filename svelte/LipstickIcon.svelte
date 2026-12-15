<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.69 9.42L9.69 6.88Q9.69 5.96 10.49 5.49L13.51 3.66Q14.31 3.19 14.31 4.11L14.31 9.42z'/><rect x='8.77' y='9.42' width='6.46' height='2.77' rx='0.69'/><rect x='7.85' y='12.19' width='8.31' height='8.31' rx='1.85'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.69 9.42L9.69 6.88Q9.69 5.96 10.49 5.49L13.51 3.66Q14.31 3.19 14.31 4.11L14.31 9.42z'/><rect x='8.77' y='9.42' width='6.46' height='2.77' rx='0.69'/><rect x='7.85' y='12.19' width='8.31' height='8.31' rx='1.85'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 12.19h9.23M8.31 9.42h7.39' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.69 9.42L9.69 6.88Q9.69 5.96 10.49 5.49L13.51 3.66Q14.31 3.19 14.31 4.11L14.31 9.42z'/><rect x='8.77' y='9.42' width='6.46' height='2.77' rx='0.69'/><rect x='7.85' y='12.19' width='8.31' height='8.31' rx='1.85'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.69 9.42L9.69 6.88Q9.69 5.96 10.49 5.49L13.51 3.66Q14.31 3.19 14.31 4.11L14.31 9.42z'/><rect x='8.77' y='9.42' width='6.46' height='2.77' rx='0.69'/><rect x='7.85' y='12.19' width='8.31' height='8.31' rx='1.85'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.69 9.42L9.69 6.88Q9.69 5.96 10.49 5.49L13.51 3.66Q14.31 3.19 14.31 4.11L14.31 9.42z'/><rect x='8.77' y='9.42' width='6.46' height='2.77' rx='0.69'/><rect x='7.85' y='12.19' width='8.31' height='8.31' rx='1.85'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
