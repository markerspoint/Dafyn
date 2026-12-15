<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.29 11.06 4.58a1.42 1.42 0 0 1 1.89 0l7.56 6.71z'/><path d='M5.86 11.29v6.61a1.89 1.89 0 0 0 1.89 1.89h8.5a1.89 1.89 0 0 0 1.89 -1.89v-6.61'/><path d='M8.93 8.93h6.14M12 6.09v5.19'/><path d='M10.58 19.79v-2.36a1.42 1.42 0 0 1 2.83 0v2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 11.29 11.06 4.58a1.42 1.42 0 0 1 1.89 0l7.56 6.71z'/><path d='M5.86 11.29h12.28v6.61a1.89 1.89 0 0 1 -1.89 1.89h-8.5a1.89 1.89 0 0 1 -1.89 -1.89z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.93 8.93h6.14M12 6.09v5.19' stroke-width='1.5'/><path d='M5.86 11.29h12.28' stroke-width='1.5'/><path d='M10.58 19.79v-2.36a1.42 1.42 0 0 1 2.83 0v2.36z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.29 11.06 4.58a1.42 1.42 0 0 1 1.89 0l7.56 6.71z'/><path d='M5.86 11.29h12.28v6.61a1.89 1.89 0 0 1 -1.89 1.89h-8.5a1.89 1.89 0 0 1 -1.89 -1.89z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.29 11.06 4.58a1.42 1.42 0 0 1 1.89 0l7.56 6.71z'/><path d='M5.86 11.29h12.28v6.61a1.89 1.89 0 0 1 -1.89 1.89h-8.5a1.89 1.89 0 0 1 -1.89 -1.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.29 11.06 4.58a1.42 1.42 0 0 1 1.89 0l7.56 6.71z'/><path d='M5.86 11.29v6.61a1.89 1.89 0 0 0 1.89 1.89h8.5a1.89 1.89 0 0 0 1.89 -1.89v-6.61'/><path d='M8.93 8.93h6.14M12 6.09v5.19'/><path d='M10.58 19.79v-2.36a1.42 1.42 0 0 1 2.83 0v2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
