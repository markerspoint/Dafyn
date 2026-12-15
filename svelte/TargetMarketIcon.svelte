<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.75' r='2.75'/><path d='M7.25 17.5a4.75 4.75 0 0 1 9.5 0z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5v-1a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
