<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.6 9.5h14.8a1 1 0 0 0 .5-1.86l-7.4-4.3a1 1 0 0 0-1 0l-7.4 4.3a1 1 0 0 0 .5 1.86z'/><path d='M6.5 11.75v4.5M10 11.75v4.5M14 11.75v4.5M17.5 11.75v4.5'/><rect x='3.5' y='18' width='17' height='2.5' rx='1.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.6 9.5h14.8a1 1 0 0 0 .5-1.86l-7.4-4.3a1 1 0 0 0-1 0l-7.4 4.3a1 1 0 0 0 .5 1.86z'/><rect x='3.5' y='18' width='17' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 11.75v4.5M10 11.75v4.5M14 11.75v4.5M17.5 11.75v4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.6 9.5h14.8a1 1 0 0 0 .5-1.86l-7.4-4.3a1 1 0 0 0-1 0l-7.4 4.3a1 1 0 0 0 .5 1.86z'/><rect x='3.5' y='18' width='17' height='2.5' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.6 9.5h14.8a1 1 0 0 0 .5-1.86l-7.4-4.3a1 1 0 0 0-1 0l-7.4 4.3a1 1 0 0 0 .5 1.86z'/><path d='M6.5 11.75v4.5M10 11.75v4.5M14 11.75v4.5M17.5 11.75v4.5'/><rect x='3.5' y='18' width='17' height='2.5' rx='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
