<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='7.75' r='3.75'/><path d='M2.5 20.5v-.5a4.75 4.75 0 0 1 4.75-4.75h1.5A4.75 4.75 0 0 1 13.5 20v.5z'/><path d='M16 12.5h4.25a1 1 0 0 1 1 1.1l-.5 5.4a1.75 1.75 0 0 1-1.74 1.5h-2.52a1.75 1.75 0 0 1-1.74-1.5l-.5-5.4a1 1 0 0 1 1-1.1z'/><path d='M16.6 12.5v-.6a1.5 1.5 0 0 1 3 0v.6'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='7.75' r='3.75'/><path d='M2.5 20.5v-.5a4.75 4.75 0 0 1 4.75-4.75h1.5A4.75 4.75 0 0 1 13.5 20v.5z'/><path d='M16 12.5h4.25a1 1 0 0 1 1 1.1l-.5 5.4a1.75 1.75 0 0 1-1.74 1.5h-2.52a1.75 1.75 0 0 1-1.74-1.5l-.5-5.4a1 1 0 0 1 1-1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.6 12.5v-.6a1.5 1.5 0 0 1 3 0v.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='8' cy='7.75' r='3.75'/><path d='M2.5 20.5v-.5a4.75 4.75 0 0 1 4.75-4.75h1.5A4.75 4.75 0 0 1 13.5 20v.5z'/><path d='M16 12.5h4.25a1 1 0 0 1 1 1.1l-.5 5.4a1.75 1.75 0 0 1-1.74 1.5h-2.52a1.75 1.75 0 0 1-1.74-1.5l-.5-5.4a1 1 0 0 1 1-1.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='7.75' r='3.75'/><path d='M2.5 20.5v-.5a4.75 4.75 0 0 1 4.75-4.75h1.5A4.75 4.75 0 0 1 13.5 20v.5z'/><path d='M16 12.5h4.25a1 1 0 0 1 1 1.1l-.5 5.4a1.75 1.75 0 0 1-1.74 1.5h-2.52a1.75 1.75 0 0 1-1.74-1.5l-.5-5.4a1 1 0 0 1 1-1.1z'/><path d='M16.6 12.5v-.6a1.5 1.5 0 0 1 3 0v.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
