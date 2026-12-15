<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.17 20.59V3.41M3.14 7.44 7.17 3.41l4.03 4.03'/><path d='M16.83 3.41v17.18M12.81 16.56 16.83 20.59l4.03 -4.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 7.75 7.5 4l3.75 3.75z'/><path d='M12.75 16.25 16.5 20l3.75-3.75z'/><path d='M7.5 20V6M16.5 4v14'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.14 7.44 7.17 3.41l4.03 4.03z'/><path d='M12.81 16.56 16.83 20.59l4.03 -4.03z'/><path d='M7.17 20.59V5.56M16.83 3.41v15.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.17 20.59V3.41M3.14 7.44 7.17 3.41l4.03 4.03'/><path d='M16.83 3.41v17.18M12.81 16.56 16.83 20.59l4.03 -4.03'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 7.75 7.5 4l3.75 3.75z'/><path d='M12.75 16.25 16.5 20l3.75-3.75z'/><path d='M7.5 20V6M16.5 4v14'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 7.75 7.5 4l3.75 3.75z'/><path d='M12.75 16.25 16.5 20l3.75-3.75z'/><path d='M7.5 20V6M16.5 4v14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
