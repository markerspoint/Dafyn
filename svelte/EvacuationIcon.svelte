<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='14.75' cy='4.5' r='2'/><path d='M6.5 10.25 9.5 8h4l-2.5 5.25 3.25 2.25v4.75M10.75 13.5l-1.75 3.75H5.5M13.5 8l2 3.25h3'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='14.75' cy='4.5' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 10.25 9.5 8h4l-2.5 5.25 3.25 2.25v4.75M10.75 13.5l-1.75 3.75H5.5M13.5 8l2 3.25h3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><circle cx='14.75' cy='4.5' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='14.75' cy='4.5' r='2'/><path d='M6.5 10.25 9.5 8h4l-2.5 5.25 3.25 2.25v4.75M10.75 13.5l-1.75 3.75H5.5M13.5 8l2 3.25h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
