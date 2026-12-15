<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.95 11.98a1.15 1.15 0 0 1 2.11 0l3.74 7.71a0.57 0.57 0 0 1 -0.53 0.81h-8.52a0.57 0.57 0 0 1 -0.53 -0.81z'/><circle cx='12' cy='7.95' r='1.82'/><path d='M8.65 4.94a4.55 4.55 0 0 0 0 5.99M15.35 4.94a4.55 4.55 0 0 1 0 5.99M5.87 3.5a8.14 8.14 0 0 0 0 8.86M18.13 3.5a8.14 8.14 0 0 1 0 8.86'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.95 11.98a1.15 1.15 0 0 1 2.11 0l3.74 7.71a0.57 0.57 0 0 1 -0.53 0.81h-8.52a0.57 0.57 0 0 1 -0.53 -0.81z'/><circle cx='12' cy='7.95' r='1.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.65 4.94a4.55 4.55 0 0 0 0 5.99M15.35 4.94a4.55 4.55 0 0 1 0 5.99M5.87 3.5a8.14 8.14 0 0 0 0 8.86M18.13 3.5a8.14 8.14 0 0 1 0 8.86' stroke-width='2.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.95 11.98a1.15 1.15 0 0 1 2.11 0l3.74 7.71a0.57 0.57 0 0 1 -0.53 0.81h-8.52a0.57 0.57 0 0 1 -0.53 -0.81z'/><circle cx='12' cy='7.95' r='1.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.95 11.98a1.15 1.15 0 0 1 2.11 0l3.74 7.71a0.57 0.57 0 0 1 -0.53 0.81h-8.52a0.57 0.57 0 0 1 -0.53 -0.81z'/><circle cx='12' cy='7.95' r='1.82'/><path d='M8.65 4.94a4.55 4.55 0 0 0 0 5.99M15.35 4.94a4.55 4.55 0 0 1 0 5.99M5.87 3.5a8.14 8.14 0 0 0 0 8.86M18.13 3.5a8.14 8.14 0 0 1 0 8.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
