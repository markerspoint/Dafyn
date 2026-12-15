<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 9.7h10.02c0.92 0 1.71 0.67 1.84 1.54l0.88 5.22a2.09 2.09 0 0 1 -2.05 2.42H6.32a2.09 2.09 0 0 1 -2.05 -2.42l0.88 -5.22C5.28 10.37 6.07 9.7 6.99 9.7z'/><path d='M8.66 9.7V8.45a3.34 3.34 0 0 1 6.68 0v1.25'/><path d='M10.12 13.25h3.76'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.12 13.25h3.76'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 9.7h10.02c0.92 0 1.71 0.67 1.84 1.54l0.88 5.22a2.09 2.09 0 0 1 -2.05 2.42H6.32a2.09 2.09 0 0 1 -2.05 -2.42l0.88 -5.22C5.28 10.37 6.07 9.7 6.99 9.7z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.66 9.7V8.45a3.34 3.34 0 0 1 6.68 0v1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.99 9.7h10.02c0.92 0 1.71 0.67 1.84 1.54l0.88 5.22a2.09 2.09 0 0 1 -2.05 2.42H6.32a2.09 2.09 0 0 1 -2.05 -2.42l0.88 -5.22C5.28 10.37 6.07 9.7 6.99 9.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.99 9.7h10.02c0.92 0 1.71 0.67 1.84 1.54l0.88 5.22a2.09 2.09 0 0 1 -2.05 2.42H6.32a2.09 2.09 0 0 1 -2.05 -2.42l0.88 -5.22C5.28 10.37 6.07 9.7 6.99 9.7z'/><path d='M8.66 9.7V8.45a3.34 3.34 0 0 1 6.68 0v1.25'/><path d='M10.12 13.25h3.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
