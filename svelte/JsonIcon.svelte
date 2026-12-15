<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75h-.25A2.25 2.25 0 0 0 6 6v3.25A2.75 2.75 0 0 1 3.25 12 2.75 2.75 0 0 1 6 14.75V18a2.25 2.25 0 0 0 2.25 2.25h.25M15.5 3.75h.25A2.25 2.25 0 0 1 18 6v3.25A2.75 2.75 0 0 0 20.75 12 2.75 2.75 0 0 0 18 14.75V18a2.25 2.25 0 0 1-2.25 2.25h-.25'/><circle cx='12' cy='9.25' r='1.25' fill='currentColor'/><circle cx='12' cy='14.75' r='1.25' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75h-.25A2.25 2.25 0 0 0 6 6v3.25A2.75 2.75 0 0 1 3.25 12 2.75 2.75 0 0 1 6 14.75V18a2.25 2.25 0 0 0 2.25 2.25h.25M15.5 3.75h.25A2.25 2.25 0 0 1 18 6v3.25A2.75 2.75 0 0 0 20.75 12 2.75 2.75 0 0 0 18 14.75V18a2.25 2.25 0 0 1-2.25 2.25h-.25' fill='none' stroke-width='3'/><circle cx='12' cy='9.25' r='1.25' fill='currentColor'/><circle cx='12' cy='14.75' r='1.25' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.5 3.75h-.25A2.25 2.25 0 0 0 6 6v3.25A2.75 2.75 0 0 1 3.25 12 2.75 2.75 0 0 1 6 14.75V18a2.25 2.25 0 0 0 2.25 2.25h.25M15.5 3.75h.25A2.25 2.25 0 0 1 18 6v3.25A2.75 2.75 0 0 0 20.75 12 2.75 2.75 0 0 0 18 14.75V18a2.25 2.25 0 0 1-2.25 2.25h-.25' fill='none' stroke-width='3'/><circle cx='12' cy='9.25' r='1.25' fill='currentColor'/><circle cx='12' cy='14.75' r='1.25' fill='currentColor'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 3.75h-.25A2.25 2.25 0 0 0 6 6v3.25A2.75 2.75 0 0 1 3.25 12 2.75 2.75 0 0 1 6 14.75V18a2.25 2.25 0 0 0 2.25 2.25h.25M15.5 3.75h.25A2.25 2.25 0 0 1 18 6v3.25A2.75 2.75 0 0 0 20.75 12 2.75 2.75 0 0 0 18 14.75V18a2.25 2.25 0 0 1-2.25 2.25h-.25'/><circle cx='12' cy='9.25' r='1.25' fill='currentColor'/><circle cx='12' cy='14.75' r='1.25' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
