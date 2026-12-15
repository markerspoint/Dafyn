<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 20.5C10.5 14 11 8 12.5 3.5 13.5 8 13.75 14 13.5 20.5z'/><path d='M6 20.5C6 16.5 5.25 13.25 3.25 10.5 6.5 12 8.25 15.5 8.75 20.5z'/><path d='M15.25 20.5C15.75 15.75 17.5 12.25 20.75 10.5 18.75 13.25 18 16.5 18 20.5z'/><path d='M3 20.5h18'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 20.5C10.5 14 11 8 12.5 3.5 13.5 8 13.75 14 13.5 20.5z'/><path d='M6 20.5C6 16.5 5.25 13.25 3.25 10.5 6.5 12 8.25 15.5 8.75 20.5z'/><path d='M15.25 20.5C15.75 15.75 17.5 12.25 20.75 10.5 18.75 13.25 18 16.5 18 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5h18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.5 20.5C10.5 14 11 8 12.5 3.5 13.5 8 13.75 14 13.5 20.5z'/><path d='M6 20.5C6 16.5 5.25 13.25 3.25 10.5 6.5 12 8.25 15.5 8.75 20.5z'/><path d='M15.25 20.5C15.75 15.75 17.5 12.25 20.75 10.5 18.75 13.25 18 16.5 18 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 20.5C10.5 14 11 8 12.5 3.5 13.5 8 13.75 14 13.5 20.5z'/><path d='M6 20.5C6 16.5 5.25 13.25 3.25 10.5 6.5 12 8.25 15.5 8.75 20.5z'/><path d='M15.25 20.5C15.75 15.75 17.5 12.25 20.75 10.5 18.75 13.25 18 16.5 18 20.5z'/><path d='M3 20.5h18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
