<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.25a4.59 4.59 0 0 1 9.19 0c0 2.07 -1.38 3.45 -4.59 3.45s-4.59 -1.38 -4.59 -3.45z'/><path d='M11.31 12.12 20.04 4.31M12.92 14.65 20.5 9.36'/><path d='M8.09 12.58v2.76'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 16.25a4.59 4.59 0 0 1 9.19 0c0 2.07 -1.38 3.45 -4.59 3.45s-4.59 -1.38 -4.59 -3.45z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.09 11.43v3.91' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.25a4.59 4.59 0 0 1 9.19 0c0 2.07 -1.38 3.45 -4.59 3.45s-4.59 -1.38 -4.59 -3.45z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.31 12.12 20.04 4.31M12.92 14.65 20.5 9.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 16.25a4.59 4.59 0 0 1 9.19 0c0 2.07 -1.38 3.45 -4.59 3.45s-4.59 -1.38 -4.59 -3.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.25a4.59 4.59 0 0 1 9.19 0c0 2.07 -1.38 3.45 -4.59 3.45s-4.59 -1.38 -4.59 -3.45z'/><path d='M11.31 12.12 20.04 4.31M12.92 14.65 20.5 9.36'/><path d='M8.09 12.58v2.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
