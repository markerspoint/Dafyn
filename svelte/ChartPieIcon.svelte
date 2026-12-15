<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.91a7.6 7.6 0 1 0 7.6 7.6h-7.6z'/><path d='M13.4 2.88a7.6 7.6 0 0 1 7.6 7.6h-7.6z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.6 5.91a7.6 7.6 0 1 0 7.6 7.6h-7.6z'/><path d='M13.4 2.88a7.6 7.6 0 0 1 7.6 7.6h-7.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 5.91a7.6 7.6 0 1 0 7.6 7.6h-7.6z'/><path d='M13.4 2.88a7.6 7.6 0 0 1 7.6 7.6h-7.6z'/></g>", "color": "<g fill=\"#fcd34d\" stroke=\"#fcd34d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g><g fill=\"#f59e0b\" stroke=\"none\"><path d='M13.3 2.5Q14.9 2.5 16.4 3.1Q17.9 3.7 19 4.9Q20.1 6 20.7 7.4Q21.4 8.9 21.4 10.6Q21.4 10.8 21.3 11Q21.2 11.1 21.1 11.3Q20.9 11.4 20.8 11.5Q20.6 11.6 20.4 11.6H13.3Q13.1 11.6 12.9 11.5Q12.7 11.4 12.6 11.3Q12.5 11.1 12.4 11Q12.3 10.8 12.3 10.6V3.5Q12.3 3.3 12.4 3.1Q12.5 2.9 12.6 2.8Q12.7 2.7 12.9 2.6Q13.1 2.5 13.3 2.5Z'/></g>", "tonal": "<g opacity=\".35\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.7 6.33a7.08 7.08 0 1 0 7.08 7.08h-7.08z'/><path d='M13.3 3.5a7.08 7.08 0 0 1 7.08 7.08h-7.08z'/></g></g><g fill=\"currentColor\" stroke=\"none\"><path d='M13.3 2.5Q14.9 2.5 16.4 3.1Q17.9 3.7 19 4.9Q20.1 6 20.7 7.4Q21.4 8.9 21.4 10.6Q21.4 10.8 21.3 11Q21.2 11.1 21.1 11.3Q20.9 11.4 20.8 11.5Q20.6 11.6 20.4 11.6H13.3Q13.1 11.6 12.9 11.5Q12.7 11.4 12.6 11.3Q12.5 11.1 12.4 11Q12.3 10.8 12.3 10.6V3.5Q12.3 3.3 12.4 3.1Q12.5 2.9 12.6 2.8Q12.7 2.7 12.9 2.6Q13.1 2.5 13.3 2.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
