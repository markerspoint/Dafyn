<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.76a2.12 2.12 0 0 1 2.03 0l5.62 3.04c0.64 0.37 1.06 1.06 1.06 1.8v6.81c0 0.74 -0.41 1.43 -1.06 1.8l-5.62 3.04a2.12 2.12 0 0 1 -2.03 0l-5.62 -3.04a2.07 2.07 0 0 1 -1.06 -1.8V8.59c0 -0.74 0.41 -1.43 1.06 -1.8z'/><path d='M4.63 7.63l7.37 4.14 7.37 -4.14M12 11.77v8.52'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.63 7.63l7.37 4.14 7.37 -4.14M12 11.77v8.52' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.76a2.12 2.12 0 0 1 2.03 0l5.62 3.04c0.64 0.37 1.06 1.06 1.06 1.8v6.81c0 0.74 -0.41 1.43 -1.06 1.8l-5.62 3.04a2.12 2.12 0 0 1 -2.03 0l-5.62 -3.04a2.07 2.07 0 0 1 -1.06 -1.8V8.59c0 -0.74 0.41 -1.43 1.06 -1.8z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.99 3.76a2.12 2.12 0 0 1 2.03 0l5.62 3.04c0.64 0.37 1.06 1.06 1.06 1.8v6.81c0 0.74 -0.41 1.43 -1.06 1.8l-5.62 3.04a2.12 2.12 0 0 1 -2.03 0l-5.62 -3.04a2.07 2.07 0 0 1 -1.06 -1.8V8.59c0 -0.74 0.41 -1.43 1.06 -1.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.76a2.12 2.12 0 0 1 2.03 0l5.62 3.04c0.64 0.37 1.06 1.06 1.06 1.8v6.81c0 0.74 -0.41 1.43 -1.06 1.8l-5.62 3.04a2.12 2.12 0 0 1 -2.03 0l-5.62 -3.04a2.07 2.07 0 0 1 -1.06 -1.8V8.59c0 -0.74 0.41 -1.43 1.06 -1.8z'/><path d='M4.63 7.63l7.37 4.14 7.37 -4.14M12 11.77v8.52'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
