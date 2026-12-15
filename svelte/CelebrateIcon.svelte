<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.5L14.35 10.26L19.61 11.03L15.8 14.74L16.7 19.97L12 17.5L7.3 19.97L8.2 14.74L4.39 11.03L9.65 10.26z'/><path d='M4.5 3.5l1.25 1.75M19.5 3.5l-1.25 1.75M12 2.25v1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.5L14.35 10.26L19.61 11.03L15.8 14.74L16.7 19.97L12 17.5L7.3 19.97L8.2 14.74L4.39 11.03L9.65 10.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 3.5l1.25 1.75M19.5 3.5l-1.25 1.75M12 2.25v1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 5.5L14.35 10.26L19.61 11.03L15.8 14.74L16.7 19.97L12 17.5L7.3 19.97L8.2 14.74L4.39 11.03L9.65 10.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.5L14.35 10.26L19.61 11.03L15.8 14.74L16.7 19.97L12 17.5L7.3 19.97L8.2 14.74L4.39 11.03L9.65 10.26z'/><path d='M4.5 3.5l1.25 1.75M19.5 3.5l-1.25 1.75M12 2.25v1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
