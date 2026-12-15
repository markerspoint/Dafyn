<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 9.33a12.9 12.9 0 0 1 18.25 0M5.85 12.3a8.68 8.68 0 0 1 12.29 0M8.84 15.3a4.47 4.47 0 0 1 6.31 0M12 18.45h0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 18.01 3.5 9.51a12.02 12.02 0 0 1 17 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.31 11.55a10.04 10.04 0 0 1 15.37 0M7.32 14.09a6.1 6.1 0 0 1 9.36 0M10.3 16.58a2.22 2.22 0 0 1 3.4 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.01 3.5 9.51a12.02 12.02 0 0 1 17 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 18.45 2.88 9.33a12.9 12.9 0 0 1 18.25 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 9.33a12.9 12.9 0 0 1 18.25 0M5.85 12.3a8.68 8.68 0 0 1 12.29 0M8.84 15.3a4.47 4.47 0 0 1 6.31 0M12 18.45h0'/></g>", "color": "<g fill=\"#bae6fd\" stroke=\"none\"><path d='M12 18.01 3.5 9.51a12.02 12.02 0 0 1 17 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.31 11.55a10.04 10.04 0 0 1 15.37 0M7.32 14.09a6.1 6.1 0 0 1 9.36 0M10.3 16.58a2.22 2.22 0 0 1 3.4 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.01 3.5 9.51a12.02 12.02 0 0 1 17 0z'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
