<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 9.6Q13.5 10.5 14.4 10.5L19.6 10.5Q20.5 10.5 19.86 9.86L14.14 4.14Q13.5 3.5 13.5 4.4Z'/><path d='M10.5 14.4Q10.5 13.5 9.6 13.5L4.4 13.5Q3.5 13.5 4.14 14.14L9.86 19.86Q10.5 20.5 10.5 19.6Z'/><path d='M15.5 8.5 20.5 3.5M8.5 15.5 3.5 20.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 9.6Q13.5 10.5 14.4 10.5L19.6 10.5Q20.5 10.5 19.86 9.86L14.14 4.14Q13.5 3.5 13.5 4.4Z'/><path d='M10.5 14.4Q10.5 13.5 9.6 13.5L4.4 13.5Q3.5 13.5 4.14 14.14L9.86 19.86Q10.5 20.5 10.5 19.6Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 8.5 20.5 3.5M8.5 15.5 3.5 20.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.5 9.6Q13.5 10.5 14.4 10.5L19.6 10.5Q20.5 10.5 19.86 9.86L14.14 4.14Q13.5 3.5 13.5 4.4Z'/><path d='M10.5 14.4Q10.5 13.5 9.6 13.5L4.4 13.5Q3.5 13.5 4.14 14.14L9.86 19.86Q10.5 20.5 10.5 19.6Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 9.6Q13.5 10.5 14.4 10.5L19.6 10.5Q20.5 10.5 19.86 9.86L14.14 4.14Q13.5 3.5 13.5 4.4Z'/><path d='M10.5 14.4Q10.5 13.5 9.6 13.5L4.4 13.5Q3.5 13.5 4.14 14.14L9.86 19.86Q10.5 20.5 10.5 19.6Z'/><path d='M15.5 8.5 20.5 3.5M8.5 15.5 3.5 20.5'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 9.6Q13.5 10.5 14.4 10.5L19.6 10.5Q20.5 10.5 19.86 9.86L14.14 4.14Q13.5 3.5 13.5 4.4Z'/><path d='M10.5 14.4Q10.5 13.5 9.6 13.5L4.4 13.5Q3.5 13.5 4.14 14.14L9.86 19.86Q10.5 20.5 10.5 19.6Z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 8.5 20.5 3.5M8.5 15.5 3.5 20.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
