<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='4.25' r='2.25'/><path d='M7 9a1.75 1.75 0 0 1 3.5 0v3.75h4a1.75 1.75 0 0 1 0 3.5H8.75A1.75 1.75 0 0 1 7 14.5z'/><path d='M16 15.5v5h2M4 9v11.5M4 18h8.5v2.5M10.25 10.25l3.25 1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='4.25' r='2.25'/><path d='M7 9a1.75 1.75 0 0 1 3.5 0v3.75h4a1.75 1.75 0 0 1 0 3.5H8.75A1.75 1.75 0 0 1 7 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16 15.5v5h2M4 9v11.5M4 18h8.5v2.5M10.25 10.25l3.25 1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8.75' cy='4.25' r='2.25'/><path d='M7 9a1.75 1.75 0 0 1 3.5 0v3.75h4a1.75 1.75 0 0 1 0 3.5H8.75A1.75 1.75 0 0 1 7 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='4.25' r='2.25'/><path d='M7 9a1.75 1.75 0 0 1 3.5 0v3.75h4a1.75 1.75 0 0 1 0 3.5H8.75A1.75 1.75 0 0 1 7 14.5z'/><path d='M16 15.5v5h2M4 9v11.5M4 18h8.5v2.5M10.25 10.25l3.25 1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
