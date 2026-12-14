<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 13.95Q20.75 14.5 20.04 15.05L15.71 18.45Q15 19 15 18.1L15 10.9Q15 10 15.71 10.55Z'/><path d='M15 14.5L9 14.5A4.5 4.5 0 0 1 4.5 10L4.5 3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 13.95Q20.75 14.5 20.04 15.05L15.71 18.45Q15 19 15 18.1L15 10.9Q15 10 15.71 10.55Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 14.5L9 14.5A4.5 4.5 0 0 1 4.5 10L4.5 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M20.04 13.95Q20.75 14.5 20.04 15.05L15.71 18.45Q15 19 15 18.1L15 10.9Q15 10 15.71 10.55Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.04 13.95Q20.75 14.5 20.04 15.05L15.71 18.45Q15 19 15 18.1L15 10.9Q15 10 15.71 10.55Z'/><path d='M15 14.5L9 14.5A4.5 4.5 0 0 1 4.5 10L4.5 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
