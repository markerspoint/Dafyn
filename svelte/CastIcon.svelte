<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10V8a4 4 0 0 1 4-4h8.5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H14'/><path d='M4 13.5a6.5 6.5 0 0 1 6.5 6.5M4 17a3 3 0 0 1 3 3'/><circle cx='4.25' cy='19.75' r='.6' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10V8a4 4 0 0 1 4-4h8.5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H14a10 10 0 0 0-10-10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 13.5a6.5 6.5 0 0 1 6.5 6.5M4 17a3 3 0 0 1 3 3'/><circle cx='4.25' cy='19.75' r='.6' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M4 10V8a4 4 0 0 1 4-4h8.5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H14a10 10 0 0 0-10-10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10V8a4 4 0 0 1 4-4h8.5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H14'/><path d='M4 13.5a6.5 6.5 0 0 1 6.5 6.5M4 17a3 3 0 0 1 3 3'/><circle cx='4.25' cy='19.75' r='.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
