<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.93 9.59Q8.25 9 8.93 8.41L12.82 5.09Q13.5 4.5 13.5 5.4L13.5 12.6Q13.5 13.5 12.82 12.91Z'/><path d='M13.5 9L14 9A6.5 6.5 0 0 1 20.5 15.5L20.5 19.75'/><path d='M7 4.25L2.5 9L7 13.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.93 9.59Q8.25 9 8.93 8.41L12.82 5.09Q13.5 4.5 13.5 5.4L13.5 12.6Q13.5 13.5 12.82 12.91Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 9L14 9A6.5 6.5 0 0 1 20.5 15.5L20.5 19.75'/><path d='M7 4.25L2.5 9L7 13.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M8.93 9.59Q8.25 9 8.93 8.41L12.82 5.09Q13.5 4.5 13.5 5.4L13.5 12.6Q13.5 13.5 12.82 12.91Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.93 9.59Q8.25 9 8.93 8.41L12.82 5.09Q13.5 4.5 13.5 5.4L13.5 12.6Q13.5 13.5 12.82 12.91Z'/><path d='M13.5 9L14 9A6.5 6.5 0 0 1 20.5 15.5L20.5 19.75'/><path d='M7 4.25L2.5 9L7 13.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
