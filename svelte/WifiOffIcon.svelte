<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.44a12.02 12.02 0 0 1 17 0M6.27 13.21a8.09 8.09 0 0 1 11.45 0M9.06 16a4.16 4.16 0 0 1 5.88 0M12 18.94h0'/><path d='M4.14 4.14l15.72 15.72'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 18.94 3.5 10.44a12.02 12.02 0 0 1 17 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.31 12.48a10.04 10.04 0 0 1 15.37 0M7.32 15.02a6.1 6.1 0 0 1 9.36 0M10.3 17.51a2.22 2.22 0 0 1 3.4 0'/><path d='M4.14 4.14l15.72 15.72' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.94 3.5 10.44a12.02 12.02 0 0 1 17 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.14 4.14l15.72 15.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 18.94 3.5 10.44a12.02 12.02 0 0 1 17 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.44a12.02 12.02 0 0 1 17 0M6.27 13.21a8.09 8.09 0 0 1 11.45 0M9.06 16a4.16 4.16 0 0 1 5.88 0M12 18.94h0'/><path d='M4.14 4.14l15.72 15.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
