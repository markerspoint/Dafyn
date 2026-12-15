<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.66h17.18M3.41 10.02h10.73'/><path d='M3.41 17.54c1.34 -2.42 2.95 -2.42 4.29 0s2.95 2.42 4.29 0 2.95 -2.42 4.29 0 2.95 2.42 4.29 0'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10' fill='none' stroke-width='3'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0' fill='none' stroke-width='2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.41 4.66h17.18M3.41 10.02h10.73' fill='none' stroke-width='3'/><path d='M3.41 17.54c1.34 -2.42 2.95 -2.42 4.29 0s2.95 2.42 4.29 0 2.95 -2.42 4.29 0 2.95 2.42 4.29 0' fill='none' stroke-width='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.41 4.66h17.18M3.41 10.02h10.73'/><path d='M3.41 17.54c1.34 -2.42 2.95 -2.42 4.29 0s2.95 2.42 4.29 0 2.95 -2.42 4.29 0 2.95 2.42 4.29 0'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 5.16h16M4 10.16h10' fill='none' stroke-width='3'/><path d='M4 17.16c1.25 -2.25 2.75 -2.25 4 0s2.75 2.25 4 0 2.75 -2.25 4 0 2.75 2.25 4 0' fill='none' stroke-width='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
