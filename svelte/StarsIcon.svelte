<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 5.25L12.29 10.09L17.61 10.78L13.71 14.46L14.7 19.72L10 17.15L5.3 19.72L6.29 14.46L2.39 10.78L7.71 10.09z'/><path d='M18.25 2.5c0.55 2.06 0.69 2.2 2.75 2.75c-2.06 0.55 -2.2 0.69 -2.75 2.75c-0.55 -2.06 -0.69 -2.2 -2.75 -2.75c2.06 -0.55 2.2 -0.69 2.75 -2.75z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 5.25L12.29 10.09L17.61 10.78L13.71 14.46L14.7 19.72L10 17.15L5.3 19.72L6.29 14.46L2.39 10.78L7.71 10.09z'/><path d='M18.25 2.5c0.55 2.06 0.69 2.2 2.75 2.75c-2.06 0.55 -2.2 0.69 -2.75 2.75c-0.55 -2.06 -0.69 -2.2 -2.75 -2.75c2.06 -0.55 2.2 -0.69 2.75 -2.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 5.25L12.29 10.09L17.61 10.78L13.71 14.46L14.7 19.72L10 17.15L5.3 19.72L6.29 14.46L2.39 10.78L7.71 10.09z'/><path d='M18.25 2.5c0.55 2.06 0.69 2.2 2.75 2.75c-2.06 0.55 -2.2 0.69 -2.75 2.75c-0.55 -2.06 -0.69 -2.2 -2.75 -2.75c2.06 -0.55 2.2 -0.69 2.75 -2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 5.25L12.29 10.09L17.61 10.78L13.71 14.46L14.7 19.72L10 17.15L5.3 19.72L6.29 14.46L2.39 10.78L7.71 10.09z'/><path d='M18.25 2.5c0.55 2.06 0.69 2.2 2.75 2.75c-2.06 0.55 -2.2 0.69 -2.75 2.75c-0.55 -2.06 -0.69 -2.2 -2.75 -2.75c2.06 -0.55 2.2 -0.69 2.75 -2.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
