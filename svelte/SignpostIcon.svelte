<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75h11.25a1.5 1.5 0 0 1 1.1.5l2.15 2.5-2.15 2.5a1.5 1.5 0 0 1-1.1.5H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z'/><path d='M19 11.75H7.75a1.5 1.5 0 0 0-1.1.5L4.5 14.75l2.15 2.5a1.5 1.5 0 0 0 1.1.5H19a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z'/><path d='M12 2.5v1.25M12 9.75v2M12 17.75v3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75h11.25a1.5 1.5 0 0 1 1.1.5l2.15 2.5-2.15 2.5a1.5 1.5 0 0 1-1.1.5H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z'/><path d='M19 11.75H7.75a1.5 1.5 0 0 0-1.1.5L4.5 14.75l2.15 2.5a1.5 1.5 0 0 0 1.1.5H19a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5v1.25M12 9.75v2M12 17.75v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 3.75h11.25a1.5 1.5 0 0 1 1.1.5l2.15 2.5-2.15 2.5a1.5 1.5 0 0 1-1.1.5H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z'/><path d='M19 11.75H7.75a1.5 1.5 0 0 0-1.1.5L4.5 14.75l2.15 2.5a1.5 1.5 0 0 0 1.1.5H19a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 3.75h11.25a1.5 1.5 0 0 1 1.1.5l2.15 2.5-2.15 2.5a1.5 1.5 0 0 1-1.1.5H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z'/><path d='M19 11.75H7.75a1.5 1.5 0 0 0-1.1.5L4.5 14.75l2.15 2.5a1.5 1.5 0 0 0 1.1.5H19a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z'/><path d='M12 2.5v1.25M12 9.75v2M12 17.75v3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
