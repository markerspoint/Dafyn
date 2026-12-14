<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5v-.5a3.5 3.5 0 0 1 3.5-3.5h.5M11 3.5h2M16.5 3.5h.5a3.5 3.5 0 0 1 3.5 3.5v.5M20.5 11v.5M3.5 11v2M3.5 16.5v.5a3.5 3.5 0 0 0 3.5 3.5h.5M11 20.5h.5'/><path d='M12.75 12.75l7.75 2.75-3.25 1.75-1.75 3.25z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 12.75l7.75 2.75-3.25 1.75-1.75 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5v-.5a3.5 3.5 0 0 1 3.5-3.5h.5M11 3.5h2M16.5 3.5h.5a3.5 3.5 0 0 1 3.5 3.5v.5M20.5 11v.5M3.5 11v2M3.5 16.5v.5a3.5 3.5 0 0 0 3.5 3.5h.5M11 20.5h.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12.75 12.75l7.75 2.75-3.25 1.75-1.75 3.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.5v-.5a3.5 3.5 0 0 1 3.5-3.5h.5M11 3.5h2M16.5 3.5h.5a3.5 3.5 0 0 1 3.5 3.5v.5M20.5 11v.5M3.5 11v2M3.5 16.5v.5a3.5 3.5 0 0 0 3.5 3.5h.5M11 20.5h.5'/><path d='M12.75 12.75l7.75 2.75-3.25 1.75-1.75 3.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
