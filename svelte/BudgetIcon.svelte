<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.1a7.51 7.51 0 1 0 7.51 7.51h-7.51z'/><path d='M13.61 2.88a7.51 7.51 0 0 1 7.51 7.51h-7.51z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.39 6.1a7.51 7.51 0 1 0 7.51 7.51h-7.51z'/><path d='M13.61 2.88a7.51 7.51 0 0 1 7.51 7.51h-7.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.1a7.51 7.51 0 1 0 7.51 7.51h-7.51z'/><path d='M13.61 2.88a7.51 7.51 0 0 1 7.51 7.51h-7.51z'/></g>", "color": "<g fill=\"#7dd3fc\" stroke=\"#7dd3fc\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g><g fill=\"#0ea5e9\" stroke=\"none\"><path d='M13.5 2.5Q15.1 2.5 16.6 3.1Q18.1 3.7 19.2 4.8Q20.3 5.9 20.9 7.4Q21.5 8.9 21.5 10.5Q21.5 10.7 21.4 10.9Q21.3 11.1 21.2 11.2Q21.1 11.3 20.9 11.4Q20.7 11.5 20.5 11.5H13.5Q13.3 11.5 13.1 11.4Q12.9 11.3 12.8 11.2Q12.7 11.1 12.6 10.9Q12.5 10.7 12.5 10.5V3.5Q12.5 3.3 12.6 3.1Q12.7 2.9 12.8 2.8Q12.9 2.7 13.1 2.6Q13.3 2.5 13.5 2.5Z'/></g>", "tonal": "<g opacity=\".35\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 6.5a7 7 0 1 0 7 7h-7z'/><path d='M13.5 3.5a7 7 0 0 1 7 7h-7z'/></g></g><g fill=\"currentColor\" stroke=\"none\"><path d='M13.5 2.5Q15.1 2.5 16.6 3.1Q18.1 3.7 19.2 4.8Q20.3 5.9 20.9 7.4Q21.5 8.9 21.5 10.5Q21.5 10.7 21.4 10.9Q21.3 11.1 21.2 11.2Q21.1 11.3 20.9 11.4Q20.7 11.5 20.5 11.5H13.5Q13.3 11.5 13.1 11.4Q12.9 11.3 12.8 11.2Q12.7 11.1 12.6 10.9Q12.5 10.7 12.5 10.5V3.5Q12.5 3.3 12.6 3.1Q12.7 2.9 12.8 2.8Q12.9 2.7 13.1 2.6Q13.3 2.5 13.5 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
