<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/><path d='M9 9.5L15 9.5A4.5 4.5 0 0 1 19.5 14L19.5 20.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 9.5L15 9.5A4.5 4.5 0 0 1 19.5 14L19.5 20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 10.05Q3.25 9.5 3.96 8.95L8.29 5.55Q9 5 9 5.9L9 13.1Q9 14 8.29 13.45Z'/><path d='M9 9.5L15 9.5A4.5 4.5 0 0 1 19.5 14L19.5 20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
