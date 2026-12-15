<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.89a3.19 3.19 0 0 1 3.19 -3.19h9.12a3.19 3.19 0 0 1 3.19 3.19v6.38a3.19 3.19 0 0 1 -3.19 3.19H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/><path d='M6.99 6.7 14.37 4.6A1.82 1.82 0 0 1 16.65 6.33V6.7'/><path d='M19.75 10.57h-2.96a2.51 2.51 0 0 0 0 5.01h2.96'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.25 9.89a3.19 3.19 0 0 1 3.19 -3.19h9.12a3.19 3.19 0 0 1 3.19 3.19v6.38a3.19 3.19 0 0 1 -3.19 3.19H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.75 10.57h-2.96a2.51 2.51 0 0 0 0 5.01h2.96'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.89a3.19 3.19 0 0 1 3.19 -3.19h9.12a3.19 3.19 0 0 1 3.19 3.19v6.38a3.19 3.19 0 0 1 -3.19 3.19H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 6.7 14.37 4.6A1.82 1.82 0 0 1 16.65 6.33V6.7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 9.89a3.19 3.19 0 0 1 3.19 -3.19h9.12a3.19 3.19 0 0 1 3.19 3.19v6.38a3.19 3.19 0 0 1 -3.19 3.19H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 9.89a3.19 3.19 0 0 1 3.19 -3.19h9.12a3.19 3.19 0 0 1 3.19 3.19v6.38a3.19 3.19 0 0 1 -3.19 3.19H7.44a3.19 3.19 0 0 1 -3.19 -3.19z'/><path d='M6.99 6.7 14.37 4.6A1.82 1.82 0 0 1 16.65 6.33V6.7'/><path d='M19.75 10.57h-2.96a2.51 2.51 0 0 0 0 5.01h2.96'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
