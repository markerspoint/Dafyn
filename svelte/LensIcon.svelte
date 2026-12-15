<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.08 4.19c1.61 2.3 2.53 5.05 2.53 7.81s-0.92 5.51 -2.53 7.81c-1.61 -2.3 -2.53 -5.05 -2.53 -7.81s0.92 -5.51 2.53 -7.81z'/><path d='M3.5 8.55H7.18M3.5 15.45H7.18M15.22 8.55 20.5 12l-5.28 3.45'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.08 4.19c1.61 2.3 2.53 5.05 2.53 7.81s-0.92 5.51 -2.53 7.81c-1.61 -2.3 -2.53 -5.05 -2.53 -7.81s0.92 -5.51 2.53 -7.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.55H7.18M3.5 15.45H7.18M15.22 8.55 20.5 12l-5.28 3.45'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.08 4.19c1.61 2.3 2.53 5.05 2.53 7.81s-0.92 5.51 -2.53 7.81c-1.61 -2.3 -2.53 -5.05 -2.53 -7.81s0.92 -5.51 2.53 -7.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.08 4.19c1.61 2.3 2.53 5.05 2.53 7.81s-0.92 5.51 -2.53 7.81c-1.61 -2.3 -2.53 -5.05 -2.53 -7.81s0.92 -5.51 2.53 -7.81z'/><path d='M3.5 8.55H7.18M3.5 15.45H7.18M15.22 8.55 20.5 12l-5.28 3.45'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.08 4.19c1.61 2.3 2.53 5.05 2.53 7.81s-0.92 5.51 -2.53 7.81c-1.61 -2.3 -2.53 -5.05 -2.53 -7.81s0.92 -5.51 2.53 -7.81z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.55H7.18M3.5 15.45H7.18M15.22 8.55 20.5 12l-5.28 3.45'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
