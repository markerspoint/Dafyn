<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='15.14' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='11.16' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='7.18' width='9.64' height='3.98' rx='1.99'/><path d='M17.45 4.88v13.61M15.14 16.19l2.3 2.3L19.75 16.19'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='15.14' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='11.16' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='7.18' width='9.64' height='3.98' rx='1.99'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.16h9.64M4.25 15.14h9.64' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='15.14' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='11.16' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='7.18' width='9.64' height='3.98' rx='1.99'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.45 4.88v13.61M15.14 16.19l2.3 2.3L19.75 16.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='15.14' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='11.16' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='7.18' width='9.64' height='3.98' rx='1.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='15.14' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='11.16' width='9.64' height='3.98' rx='1.99'/><rect x='4.25' y='7.18' width='9.64' height='3.98' rx='1.99'/><path d='M17.45 4.88v13.61M15.14 16.19l2.3 2.3L19.75 16.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
