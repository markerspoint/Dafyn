<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c3.6 0 6 2.6 6 6.25v6.5c0 3.5-2.5 6.25-6 6.25s-6-2.75-6-6.25v-6.5C6 5.1 8.4 2.5 12 2.5z'/><path d='M12 6.25v3'/><path d='M6 12.25l2.25 1.5v3M18 12.25l-2.25 1.5v3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25v3'/><path d='M6 12.25l2.25 1.5v3M18 12.25l-2.25 1.5v3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c3.6 0 6 2.6 6 6.25v6.5c0 3.5-2.5 6.25-6 6.25s-6-2.75-6-6.25v-6.5C6 5.1 8.4 2.5 12 2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.5c3.6 0 6 2.6 6 6.25v6.5c0 3.5-2.5 6.25-6 6.25s-6-2.75-6-6.25v-6.5C6 5.1 8.4 2.5 12 2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5c3.6 0 6 2.6 6 6.25v6.5c0 3.5-2.5 6.25-6 6.25s-6-2.75-6-6.25v-6.5C6 5.1 8.4 2.5 12 2.5z'/><path d='M12 6.25v3'/><path d='M6 12.25l2.25 1.5v3M18 12.25l-2.25 1.5v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
