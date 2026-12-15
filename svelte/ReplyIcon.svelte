<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.33 8.78Q2.55 8.2 3.33 7.62L8.22 3.95Q8.99 3.37 8.99 4.34L8.99 12.06Q8.99 13.03 8.22 12.45Z'/><path d='M8.99 8.2C13.82 8.2 21.07 10.35 21.07 20.28'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.2 8.46C13.7 8.46 20.45 10.46 20.45 19.71' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.33 8.78Q2.55 8.2 3.33 7.62L8.22 3.95Q8.99 3.37 8.99 4.34L8.99 12.06Q8.99 13.03 8.22 12.45Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.33 8.78Q2.55 8.2 3.33 7.62L8.22 3.95Q8.99 3.37 8.99 4.34L8.99 12.06Q8.99 13.03 8.22 12.45Z'/><path d='M8.99 8.2C13.82 8.2 21.07 10.35 21.07 20.28'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.2 8.46C13.7 8.46 20.45 10.46 20.45 19.71' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.92 9Q3.2 8.46 3.92 7.92L8.48 4.5Q9.2 3.96 9.2 4.86L9.2 12.06Q9.2 12.96 8.48 12.42Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.2 8.46C13.7 8.46 20.45 10.46 20.45 19.71' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
