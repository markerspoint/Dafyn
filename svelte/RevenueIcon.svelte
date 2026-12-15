<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='14.83' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='10.85' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='6.87' width='9.64' height='3.98' rx='1.99'/><path d='M17.45 18.81V5.2M15.14 7.5l2.3 -2.3L19.75 7.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='14.83' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='10.85' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='6.87' width='9.64' height='3.98' rx='1.99'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.85h9.64M4.25 14.83h9.64' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='14.83' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='10.85' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='6.87' width='9.64' height='3.98' rx='1.99'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.45 18.81V5.2M15.14 7.5l2.3 -2.3L19.75 7.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='14.83' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='10.85' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='6.87' width='9.64' height='3.98' rx='1.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='14.83' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='10.85' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='6.87' width='9.64' height='3.98' rx='1.99'/><path d='M17.45 18.81V5.2M15.14 7.5l2.3 -2.3L19.75 7.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
