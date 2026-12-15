<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.88 16.94a1.38 1.38 0 0 1 -1.38 -1.38 8.5 8.5 0 0 1 17 0 1.38 1.38 0 0 1 -1.38 1.38z'/><path d='M8.32 16.71V15.56a3.68 3.68 0 0 1 7.35 0v1.15M12 7.98v1.84M6.95 10.51l1.15 1.15M17.05 10.51l-1.15 1.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.88 16.94a1.38 1.38 0 0 1 -1.38 -1.38 8.5 8.5 0 0 1 17 0 1.38 1.38 0 0 1 -1.38 1.38z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 17.4V15.56a3.68 3.68 0 0 1 7.35 0v1.84z' fill='black'/><path d='M12 7.98v1.84M6.95 10.51l1.15 1.15M17.05 10.51l-1.15 1.15'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.88 16.94a1.38 1.38 0 0 1 -1.38 -1.38 8.5 8.5 0 0 1 17 0 1.38 1.38 0 0 1 -1.38 1.38z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.88 16.94a1.38 1.38 0 0 1 -1.38 -1.38 8.5 8.5 0 0 1 17 0 1.38 1.38 0 0 1 -1.38 1.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.88 16.94a1.38 1.38 0 0 1 -1.38 -1.38 8.5 8.5 0 0 1 17 0 1.38 1.38 0 0 1 -1.38 1.38z'/><path d='M8.32 16.71V15.56a3.68 3.68 0 0 1 7.35 0v1.15M12 7.98v1.84M6.95 10.51l1.15 1.15M17.05 10.51l-1.15 1.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
