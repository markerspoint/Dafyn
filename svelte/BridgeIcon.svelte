<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.55a0.89 0.89 0 0 1 0.89 -0.89h15.21a0.89 0.89 0 0 1 0.89 0.89v7.16a0.89 0.89 0 0 1 -0.89 0.89h-1.57a0.89 0.89 0 0 1 -0.89 -0.89v-1.12a4.25 4.25 0 0 0 -8.5 0v1.12a0.89 0.89 0 0 1 -0.89 0.89H4.39a0.89 0.89 0 0 1 -0.89 -0.89z'/><path d='M6.63 10.66V4.39M17.37 10.66V4.39M3.5 7.97c1.34 0 2.46 -1.34 3.13 -3.13 1.34 2.91 3.58 4.03 5.37 4.03s4.03 -1.12 5.37 -4.03c0.67 1.79 1.79 3.13 3.13 3.13'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.55a0.89 0.89 0 0 1 0.89 -0.89h15.21a0.89 0.89 0 0 1 0.89 0.89v7.16a0.89 0.89 0 0 1 -0.89 0.89h-1.57a0.89 0.89 0 0 1 -0.89 -0.89v-1.12a4.25 4.25 0 0 0 -8.5 0v1.12a0.89 0.89 0 0 1 -0.89 0.89H4.39a0.89 0.89 0 0 1 -0.89 -0.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 10.66V4.39M17.37 10.66V4.39M3.5 7.97c1.34 0 2.46 -1.34 3.13 -3.13 1.34 2.91 3.58 4.03 5.37 4.03s4.03 -1.12 5.37 -4.03c0.67 1.79 1.79 3.13 3.13 3.13'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.55a0.89 0.89 0 0 1 0.89 -0.89h15.21a0.89 0.89 0 0 1 0.89 0.89v7.16a0.89 0.89 0 0 1 -0.89 0.89h-1.57a0.89 0.89 0 0 1 -0.89 -0.89v-1.12a4.25 4.25 0 0 0 -8.5 0v1.12a0.89 0.89 0 0 1 -0.89 0.89H4.39a0.89 0.89 0 0 1 -0.89 -0.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.55a0.89 0.89 0 0 1 0.89 -0.89h15.21a0.89 0.89 0 0 1 0.89 0.89v7.16a0.89 0.89 0 0 1 -0.89 0.89h-1.57a0.89 0.89 0 0 1 -0.89 -0.89v-1.12a4.25 4.25 0 0 0 -8.5 0v1.12a0.89 0.89 0 0 1 -0.89 0.89H4.39a0.89 0.89 0 0 1 -0.89 -0.89z'/><path d='M6.63 10.66V4.39M17.37 10.66V4.39M3.5 7.97c1.34 0 2.46 -1.34 3.13 -3.13 1.34 2.91 3.58 4.03 5.37 4.03s4.03 -1.12 5.37 -4.03c0.67 1.79 1.79 3.13 3.13 3.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
