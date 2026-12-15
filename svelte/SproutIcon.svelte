<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14c-4.75 0-7.5-2.75-7.5-7.5 4.75 0 7.5 2.75 7.5 7.5z'/><path d='M12 11.5c0-4.25 2.5-7 7-7 0 4.25-2.5 7-7 7z'/><path d='M5.5 21a6.5 3.25 0 0 1 13 0z'/><path d='M12 17.75V11.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14c-4.75 0-7.5-2.75-7.5-7.5 4.75 0 7.5 2.75 7.5 7.5z'/><path d='M12 11.5c0-4.25 2.5-7 7-7 0 4.25-2.5 7-7 7z'/><path d='M5.5 21a6.5 3.25 0 0 1 13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.75V13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 14c-4.75 0-7.5-2.75-7.5-7.5 4.75 0 7.5 2.75 7.5 7.5z'/><path d='M12 11.5c0-4.25 2.5-7 7-7 0 4.25-2.5 7-7 7z'/><path d='M5.5 21a6.5 3.25 0 0 1 13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14c-4.75 0-7.5-2.75-7.5-7.5 4.75 0 7.5 2.75 7.5 7.5z'/><path d='M12 11.5c0-4.25 2.5-7 7-7 0 4.25-2.5 7-7 7z'/><path d='M5.5 21a6.5 3.25 0 0 1 13 0z'/><path d='M12 17.75V11.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
