<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 4.4Q20.5 3.5 19.6 3.5L14.4 3.5Q13.5 3.5 14.14 4.14L19.86 9.86Q20.5 10.5 20.5 9.6Z'/><path d='M3.5 19.6Q3.5 20.5 4.4 20.5L9.6 20.5Q10.5 20.5 9.86 19.86L4.14 14.14Q3.5 13.5 3.5 14.4Z'/><path d='M18.5 5.5 14 10M5.5 18.5 10 14'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 4.4Q20.5 3.5 19.6 3.5L14.4 3.5Q13.5 3.5 14.14 4.14L19.86 9.86Q20.5 10.5 20.5 9.6Z'/><path d='M3.5 19.6Q3.5 20.5 4.4 20.5L9.6 20.5Q10.5 20.5 9.86 19.86L4.14 14.14Q3.5 13.5 3.5 14.4Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 5.5 14 10M5.5 18.5 10 14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.5 4.4Q20.5 3.5 19.6 3.5L14.4 3.5Q13.5 3.5 14.14 4.14L19.86 9.86Q20.5 10.5 20.5 9.6Z'/><path d='M3.5 19.6Q3.5 20.5 4.4 20.5L9.6 20.5Q10.5 20.5 9.86 19.86L4.14 14.14Q3.5 13.5 3.5 14.4Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 4.4Q20.5 3.5 19.6 3.5L14.4 3.5Q13.5 3.5 14.14 4.14L19.86 9.86Q20.5 10.5 20.5 9.6Z'/><path d='M3.5 19.6Q3.5 20.5 4.4 20.5L9.6 20.5Q10.5 20.5 9.86 19.86L4.14 14.14Q3.5 13.5 3.5 14.4Z'/><path d='M18.5 5.5 14 10M5.5 18.5 10 14'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 4.4Q20.5 3.5 19.6 3.5L14.4 3.5Q13.5 3.5 14.14 4.14L19.86 9.86Q20.5 10.5 20.5 9.6Z'/><path d='M3.5 19.6Q3.5 20.5 4.4 20.5L9.6 20.5Q10.5 20.5 9.86 19.86L4.14 14.14Q3.5 13.5 3.5 14.4Z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 5.5 14 10M5.5 18.5 10 14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
