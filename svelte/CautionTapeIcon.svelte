<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.57' y='8.76' width='16.87' height='6.49' rx='2.16' transform='rotate(-15 12 12)'/><path d='M8.11 8.76 5.95 15.24M12.43 8.76 10.27 15.24M16.76 8.76 14.59 15.24' transform='rotate(-15 12 12)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.57' y='8.76' width='16.87' height='6.49' rx='2.16' transform='rotate(-15 12 12)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.11 8.76 5.95 15.24M12.43 8.76 10.27 15.24M16.76 8.76 14.59 15.24' transform='rotate(-15 12 12)' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.57' y='8.76' width='16.87' height='6.49' rx='2.16' transform='rotate(-15 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.57' y='8.76' width='16.87' height='6.49' rx='2.16' transform='rotate(-15 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.57' y='8.76' width='16.87' height='6.49' rx='2.16' transform='rotate(-15 12 12)'/><path d='M8.11 8.76 5.95 15.24M12.43 8.76 10.27 15.24M16.76 8.76 14.59 15.24' transform='rotate(-15 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
