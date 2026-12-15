<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><path d='M14.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><path d='M12 4.5v15.5M5 7.5h14M6 7.5 3.25 14M6 7.5 8.75 14M18 7.5 15.25 14M18 7.5l2.75 6.5'/><path d='M8.5 19.75h7'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><path d='M14.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><rect x='8' y='19' width='8' height='1.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4.5v15.5M5 7.5h14M6 7.5 3.25 14M6 7.5 8.75 14M18 7.5 15.25 14M18 7.5l2.75 6.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><path d='M14.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><rect x='8' y='19' width='8' height='1.5' rx='0.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><path d='M14.75 14h6.5a3.25 3.25 0 0 1-6.5 0z'/><path d='M12 4.5v15.5M5 7.5h14M6 7.5 3.25 14M6 7.5 8.75 14M18 7.5 15.25 14M18 7.5l2.75 6.5'/><path d='M8.5 19.75h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
