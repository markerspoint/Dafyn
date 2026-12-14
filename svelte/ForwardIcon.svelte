<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/><path d='M15 9L11.5 9A8 8 0 0 0 3.5 17L3.5 19.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 9L11.5 9A8 8 0 0 0 3.5 17L3.5 19.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 9.55Q20.75 9 20.04 8.45L15.71 5.05Q15 4.5 15 5.4L15 12.6Q15 13.5 15.71 12.95Z'/><path d='M15 9L11.5 9A8 8 0 0 0 3.5 17L3.5 19.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
