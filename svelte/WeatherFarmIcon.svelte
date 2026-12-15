<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.75 4.25 20.5 7l-3.75 2.75z'/><path d='M3.25 4.5H6.5L8 7 6.5 9.5H3.25L4.75 7z'/><path d='M7.75 7h9M12 7v13.5M9 20.5h6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.75 4.25 20.5 7l-3.75 2.75z'/><path d='M3.25 4.5H6.5L8 7 6.5 9.5H3.25L4.75 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 7h9M12 7v13.5M9 20.5h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.75 4.25 20.5 7l-3.75 2.75z'/><path d='M3.25 4.5H6.5L8 7 6.5 9.5H3.25L4.75 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.75 4.25 20.5 7l-3.75 2.75z'/><path d='M3.25 4.5H6.5L8 7 6.5 9.5H3.25L4.75 7z'/><path d='M7.75 7h9M12 7v13.5M9 20.5h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
