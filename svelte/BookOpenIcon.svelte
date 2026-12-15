<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.49C10.24 5.14 7.92 4.63 5.13 4.77a0.93 0.93 0 0 0 -0.88 0.93V16.7a0.93 0.93 0 0 0 0.97 0.93c2.6 -0.09 4.73 0.37 6.78 1.62 2.04 -1.25 4.18 -1.72 6.78 -1.62a0.93 0.93 0 0 0 0.97 -0.93V5.7a0.93 0.93 0 0 0 -0.88 -0.93c-2.78 -0.14 -5.1 0.37 -6.87 1.72z'/><path d='M12 6.49v12.53'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.49v12.53' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.49C10.24 5.14 7.92 4.63 5.13 4.77a0.93 0.93 0 0 0 -0.88 0.93V16.7a0.93 0.93 0 0 0 0.97 0.93c2.6 -0.09 4.73 0.37 6.78 1.62 2.04 -1.25 4.18 -1.72 6.78 -1.62a0.93 0.93 0 0 0 0.97 -0.93V5.7a0.93 0.93 0 0 0 -0.88 -0.93c-2.78 -0.14 -5.1 0.37 -6.87 1.72z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.49C10.24 5.14 7.92 4.63 5.13 4.77a0.93 0.93 0 0 0 -0.88 0.93V16.7a0.93 0.93 0 0 0 0.97 0.93c2.6 -0.09 4.73 0.37 6.78 1.62 2.04 -1.25 4.18 -1.72 6.78 -1.62a0.93 0.93 0 0 0 0.97 -0.93V5.7a0.93 0.93 0 0 0 -0.88 -0.93c-2.78 -0.14 -5.1 0.37 -6.87 1.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.49C10.24 5.14 7.92 4.63 5.13 4.77a0.93 0.93 0 0 0 -0.88 0.93V16.7a0.93 0.93 0 0 0 0.97 0.93c2.6 -0.09 4.73 0.37 6.78 1.62 2.04 -1.25 4.18 -1.72 6.78 -1.62a0.93 0.93 0 0 0 0.97 -0.93V5.7a0.93 0.93 0 0 0 -0.88 -0.93c-2.78 -0.14 -5.1 0.37 -6.87 1.72z'/><path d='M12 6.49v12.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
