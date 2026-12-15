<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 10.25 7.6 5.4a1.8 1.8 0 0 1 2.3-1.25l2.1.7 2.1-.7a1.8 1.8 0 0 1 2.3 1.25l1.35 4.85'/><path d='M3 10.25h18M11 16.75h2'/><circle cx='7.75' cy='16.75' r='3.25'/><circle cx='16.25' cy='16.75' r='3.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 10.25 7.6 5.4a1.8 1.8 0 0 1 2.3-1.25l2.1.7 2.1-.7a1.8 1.8 0 0 1 2.3 1.25l1.35 4.85z'/><circle cx='7.75' cy='16.75' r='3.25'/><circle cx='16.25' cy='16.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 10.25h18M11 16.75h2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 10.25 7.6 5.4a1.8 1.8 0 0 1 2.3-1.25l2.1.7 2.1-.7a1.8 1.8 0 0 1 2.3 1.25l1.35 4.85z'/><circle cx='7.75' cy='16.75' r='3.25'/><circle cx='16.25' cy='16.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 10.25 7.6 5.4a1.8 1.8 0 0 1 2.3-1.25l2.1.7 2.1-.7a1.8 1.8 0 0 1 2.3 1.25l1.35 4.85'/><path d='M3 10.25h18M11 16.75h2'/><circle cx='7.75' cy='16.75' r='3.25'/><circle cx='16.25' cy='16.75' r='3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
