<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='6.75' height='6.5' rx='2.25'/><rect x='14.25' y='14.5' width='7' height='6.75' rx='2.25'/><path d='M9.75 6.25h5.5a2.5 2.5 0 0 1 2.5 2.5v3.75M15.5 10.25l2.25 2.25 2.25-2.25'/><circle cx='6.4' cy='17.75' r='3.25'/><path d='M9.75 17.75h1.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='6.75' height='6.5' rx='2.25'/><rect x='14.25' y='14.5' width='7' height='6.75' rx='2.25'/><circle cx='6.4' cy='17.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 6.25h5.5a2.5 2.5 0 0 1 2.5 2.5v3.75M15.5 10.25l2.25 2.25 2.25-2.25'/><path d='M9.75 17.75h1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3' width='6.75' height='6.5' rx='2.25'/><rect x='14.25' y='14.5' width='7' height='6.75' rx='2.25'/><circle cx='6.4' cy='17.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='6.75' height='6.5' rx='2.25'/><rect x='14.25' y='14.5' width='7' height='6.75' rx='2.25'/><path d='M9.75 6.25h5.5a2.5 2.5 0 0 1 2.5 2.5v3.75M15.5 10.25l2.25 2.25 2.25-2.25'/><circle cx='6.4' cy='17.75' r='3.25'/><path d='M9.75 17.75h1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
