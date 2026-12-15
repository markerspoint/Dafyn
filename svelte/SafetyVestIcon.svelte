<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h2.25L12 8.5l2.25-5h2.25l1.25 3.5L20 9.5v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l2.25-2.5z'/><path d='M4 13.5h16M4 17h16'/><path d='M12 8.5v12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 13.5h18M3 17h18' stroke-width='1.6'/><path d='M12 8.5v13' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h2.25L12 8.5l2.25-5h2.25l1.25 3.5L20 9.5v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l2.25-2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 3.5h2.25L12 8.5l2.25-5h2.25l1.25 3.5L20 9.5v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l2.25-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 3.5h2.25L12 8.5l2.25-5h2.25l1.25 3.5L20 9.5v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9l2.25-2.5z'/><path d='M4 13.5h16M4 17h16'/><path d='M12 8.5v12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
