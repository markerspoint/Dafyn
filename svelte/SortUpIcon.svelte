<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.37 20.59V3.41M13.88 6.9 17.37 3.41l3.49 3.49'/><path d='M3.14 6.1h4.83M3.14 12h6.98M3.14 17.9h9.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.88 6.9 17.37 3.41l3.49 3.49z'/><path d='M17.37 20.59V5.02'/><path d='M3.14 6.1h4.83M3.14 12h6.98M3.14 17.9h9.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.37 20.59V3.41M13.88 6.9 17.37 3.41l3.49 3.49'/><path d='M3.14 6.1h4.83M3.14 12h6.98M3.14 17.9h9.12'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.75 7.25 17 4l3.25 3.25z'/><path d='M17 20V5.5'/><path d='M3.75 6.5h4.5M3.75 12h6.5M3.75 17.5h8.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
