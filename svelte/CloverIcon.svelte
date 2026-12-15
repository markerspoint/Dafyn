<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(120 12 10.99)'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(240 12 10.99)'/><path d='M12 10.99c0 3.62 0.91 6.79 2.72 9.51'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(120 12 10.99)'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(240 12 10.99)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.99c0 3.62 0.91 6.79 2.72 9.51'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(120 12 10.99)'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(240 12 10.99)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(120 12 10.99)'/><path d='M12 10.99 8.65 7.64A2.37 2.37 0 1 1 12 4.29 2.37 2.37 0 1 1 15.35 7.64Z' transform='rotate(240 12 10.99)'/><path d='M12 10.99c0 3.62 0.91 6.79 2.72 9.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
