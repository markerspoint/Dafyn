<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a2.5 2.5 0 0 1 2.5 2.5c0 .8-.4 1.5-.9 2 .6.8.9 1.85.9 3v3c0 1.75-1.1 3.25-2.5 3.25S9.5 15.25 9.5 13.5v-3c0-1.15.3-2.2.9-3-.5-.5-.9-1.2-.9-2A2.5 2.5 0 0 1 12 3z'/><path d='M9.75 9 7 7.5 6 5.5M14.25 9l2.75-1.5 1-2M9.75 13.5 7 15l-1 2M14.25 13.5l2.75 1.5 1 2'/><path d='M12 16.75c0 2 1 3.75 3 4 1.25.15 2.25-.4 2.5-1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a2.5 2.5 0 0 1 2.5 2.5c0 .8-.4 1.5-.9 2 .6.8.9 1.85.9 3v3c0 1.75-1.1 3.25-2.5 3.25S9.5 15.25 9.5 13.5v-3c0-1.15.3-2.2.9-3-.5-.5-.9-1.2-.9-2A2.5 2.5 0 0 1 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 9 7 7.5 6 5.5M14.25 9l2.75-1.5 1-2M9.75 13.5 7 15l-1 2M14.25 13.5l2.75 1.5 1 2'/><path d='M12 16.75c0 2 1 3.75 3 4 1.25.15 2.25-.4 2.5-1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3a2.5 2.5 0 0 1 2.5 2.5c0 .8-.4 1.5-.9 2 .6.8.9 1.85.9 3v3c0 1.75-1.1 3.25-2.5 3.25S9.5 15.25 9.5 13.5v-3c0-1.15.3-2.2.9-3-.5-.5-.9-1.2-.9-2A2.5 2.5 0 0 1 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a2.5 2.5 0 0 1 2.5 2.5c0 .8-.4 1.5-.9 2 .6.8.9 1.85.9 3v3c0 1.75-1.1 3.25-2.5 3.25S9.5 15.25 9.5 13.5v-3c0-1.15.3-2.2.9-3-.5-.5-.9-1.2-.9-2A2.5 2.5 0 0 1 12 3z'/><path d='M9.75 9 7 7.5 6 5.5M14.25 9l2.75-1.5 1-2M9.75 13.5 7 15l-1 2M14.25 13.5l2.75 1.5 1 2'/><path d='M12 16.75c0 2 1 3.75 3 4 1.25.15 2.25-.4 2.5-1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
