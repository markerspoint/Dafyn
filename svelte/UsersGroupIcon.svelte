<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='8' r='3.75'/><path d='M2.5 20.5v-.25A5.75 5.75 0 0 1 8.25 14.5h1.5a5.75 5.75 0 0 1 5.75 5.75v.25'/><path d='M15 4.6a3.5 3.5 0 0 1 0 6.8'/><path d='M17.5 14.75a5.75 5.75 0 0 1 4 5.5v.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='8' r='3.75'/><path d='M2.5 20.5v-.25A5.75 5.75 0 0 1 8.25 14.5h1.5a5.75 5.75 0 0 1 5.75 5.75v.25z'/><path d='M15 4.6a3.5 3.5 0 0 1 0 6.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 14.75a5.75 5.75 0 0 1 4 5.5v.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9' cy='8' r='3.75'/><path d='M2.5 20.5v-.25A5.75 5.75 0 0 1 8.25 14.5h1.5a5.75 5.75 0 0 1 5.75 5.75v.25z'/><path d='M15 4.6a3.5 3.5 0 0 1 0 6.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='8' r='3.75'/><path d='M2.5 20.5v-.25A5.75 5.75 0 0 1 8.25 14.5h1.5a5.75 5.75 0 0 1 5.75 5.75v.25'/><path d='M15 4.6a3.5 3.5 0 0 1 0 6.8'/><path d='M17.5 14.75a5.75 5.75 0 0 1 4 5.5v.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
