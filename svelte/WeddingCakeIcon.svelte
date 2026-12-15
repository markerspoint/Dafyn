<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.5' width='17' height='5' rx='2'/><rect x='6' y='10.75' width='12' height='4.75' rx='1.75'/><rect x='8.5' y='6.25' width='7' height='4.5' rx='1.5'/><path d='M12 5.48C10.56 4.58 9.9 3.74 9.9 2.84A1.08 1.08 0 0 1 12 2.36A1.08 1.08 0 0 1 14.1 2.84C14.1 3.74 13.44 4.58 12 5.48z' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 15.5h13M8 10.75h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.5' width='17' height='5' rx='2'/><rect x='6' y='10.75' width='12' height='4.75' rx='1.75'/><rect x='8.5' y='6.25' width='7' height='4.5' rx='1.5'/><path d='M12 5.48C10.56 4.58 9.9 3.74 9.9 2.84A1.08 1.08 0 0 1 12 2.36A1.08 1.08 0 0 1 14.1 2.84C14.1 3.74 13.44 4.58 12 5.48z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='15.5' width='17' height='5' rx='2'/><rect x='6' y='10.75' width='12' height='4.75' rx='1.75'/><rect x='8.5' y='6.25' width='7' height='4.5' rx='1.5'/><path d='M12 5.48C10.56 4.58 9.9 3.74 9.9 2.84A1.08 1.08 0 0 1 12 2.36A1.08 1.08 0 0 1 14.1 2.84C14.1 3.74 13.44 4.58 12 5.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='15.5' width='17' height='5' rx='2'/><rect x='6' y='10.75' width='12' height='4.75' rx='1.75'/><rect x='8.5' y='6.25' width='7' height='4.5' rx='1.5'/><path d='M12 5.48C10.56 4.58 9.9 3.74 9.9 2.84A1.08 1.08 0 0 1 12 2.36A1.08 1.08 0 0 1 14.1 2.84C14.1 3.74 13.44 4.58 12 5.48z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
