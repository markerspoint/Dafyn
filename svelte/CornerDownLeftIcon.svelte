<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 13.95Q3.25 14.5 3.96 15.05L8.29 18.45Q9 19 9 18.1L9 10.9Q9 10 8.29 10.55Z'/><path d='M9 14.5L15 14.5A4.5 4.5 0 0 0 19.5 10L19.5 3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 13.95Q3.25 14.5 3.96 15.05L8.29 18.45Q9 19 9 18.1L9 10.9Q9 10 8.29 10.55Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 14.5L15 14.5A4.5 4.5 0 0 0 19.5 10L19.5 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.96 13.95Q3.25 14.5 3.96 15.05L8.29 18.45Q9 19 9 18.1L9 10.9Q9 10 8.29 10.55Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.96 13.95Q3.25 14.5 3.96 15.05L8.29 18.45Q9 19 9 18.1L9 10.9Q9 10 8.29 10.55Z'/><path d='M9 14.5L15 14.5A4.5 4.5 0 0 0 19.5 10L19.5 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
