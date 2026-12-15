<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.95v16.1M3.95 12h16.1'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6a2.25 2.25 0 0 1 4.5 0v3.75H18a2.25 2.25 0 0 1 0 4.5h-3.75V18a2.25 2.25 0 0 1-4.5 0v-3.75H6a2.25 2.25 0 0 1 0-4.5h3.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.58 5.56a2.42 2.42 0 0 1 4.83 0v4.03H18.44a2.42 2.42 0 0 1 0 4.83h-4.03V18.44a2.42 2.42 0 0 1 -4.83 0v-4.03H5.56a2.42 2.42 0 0 1 0 -4.83h4.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.95v16.1M3.95 12h16.1'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6a2.25 2.25 0 0 1 4.5 0v3.75H18a2.25 2.25 0 0 1 0 4.5h-3.75V18a2.25 2.25 0 0 1-4.5 0v-3.75H6a2.25 2.25 0 0 1 0-4.5h3.75z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6a2.25 2.25 0 0 1 4.5 0v3.75H18a2.25 2.25 0 0 1 0 4.5h-3.75V18a2.25 2.25 0 0 1-4.5 0v-3.75H6a2.25 2.25 0 0 1 0-4.5h3.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
