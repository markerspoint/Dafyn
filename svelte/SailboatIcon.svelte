<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 2.75v11H4.6a.75.75 0 0 1-.6-1.2z'/><path d='M13.25 5.5l5.6 7.1a.75.75 0 0 1-.6 1.15h-5z'/><path d='M2.75 16.25h18.5l-1.6 3a2 2 0 0 1-1.75 1H6.1a2 2 0 0 1-1.75-1z'/><path d='M12 13.75v2.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 2.75v11H4.6a.75.75 0 0 1-.6-1.2z'/><path d='M13.25 5.5l5.6 7.1a.75.75 0 0 1-.6 1.15h-5z'/><path d='M2.75 16.25h18.5l-1.6 3a2 2 0 0 1-1.75 1H6.1a2 2 0 0 1-1.75-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 13.75v2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.75 2.75v11H4.6a.75.75 0 0 1-.6-1.2z'/><path d='M13.25 5.5l5.6 7.1a.75.75 0 0 1-.6 1.15h-5z'/><path d='M2.75 16.25h18.5l-1.6 3a2 2 0 0 1-1.75 1H6.1a2 2 0 0 1-1.75-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 2.75v11H4.6a.75.75 0 0 1-.6-1.2z'/><path d='M13.25 5.5l5.6 7.1a.75.75 0 0 1-.6 1.15h-5z'/><path d='M2.75 16.25h18.5l-1.6 3a2 2 0 0 1-1.75 1H6.1a2 2 0 0 1-1.75-1z'/><path d='M12 13.75v2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
