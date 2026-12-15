<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(120 12 11)'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(240 12 11)'/><path d='M12 11c0 4 1 7.5 3 10.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(120 12 11)'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(240 12 11)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11c0 4 1 7.5 3 10.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(120 12 11)'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(240 12 11)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(120 12 11)'/><path d='M12 11 8.3 7.3A2.62 2.62 0 1 1 12 3.6 2.62 2.62 0 1 1 15.7 7.3Z' transform='rotate(240 12 11)'/><path d='M12 11c0 4 1 7.5 3 10.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
