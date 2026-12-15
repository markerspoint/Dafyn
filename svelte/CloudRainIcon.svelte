<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.29 13.49h8.46a3.39 3.39 0 0 0 0.51 -6.73A4.66 4.66 0 0 0 7.16 8.2 2.67 2.67 0 0 0 7.29 13.49z'/><path d='M7.92 15.61l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/><path d='M11.52 17.09l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/><path d='M15.12 15.61l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.29 13.49h8.46a3.39 3.39 0 0 0 0.51 -6.73A4.66 4.66 0 0 0 7.16 8.2 2.67 2.67 0 0 0 7.29 13.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.92 15.61l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/><path d='M11.52 17.09l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/><path d='M15.12 15.61l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.29 13.49h8.46a3.39 3.39 0 0 0 0.51 -6.73A4.66 4.66 0 0 0 7.16 8.2 2.67 2.67 0 0 0 7.29 13.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.29 13.49h8.46a3.39 3.39 0 0 0 0.51 -6.73A4.66 4.66 0 0 0 7.16 8.2 2.67 2.67 0 0 0 7.29 13.49z'/><path d='M7.92 15.61l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/><path d='M11.52 17.09l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/><path d='M15.12 15.61l-1.02 1.61a1.19 1.19 0 1 0 2.03 0z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
