<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.76a2.07 2.07 0 0 1 2.02 0l5.61 3.13a1.84 1.84 0 0 1 0.97 1.61v6.99a1.84 1.84 0 0 1 -0.97 1.61l-5.61 3.13a2.07 2.07 0 0 1 -2.02 0l-5.61 -3.13a1.84 1.84 0 0 1 -0.97 -1.61V8.5A1.84 1.84 0 0 1 5.37 6.89z'/><path d='M4.87 7.63 12 11.54l7.13 -3.91M12 11.54V19.82'/><path d='M8.32 5.65l7.13 3.96'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.87 7.63 12 11.54l7.13 -3.91M12 11.54V19.82' stroke-width='1.6'/><path d='M8.32 5.65l7.13 3.96' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.76a2.07 2.07 0 0 1 2.02 0l5.61 3.13a1.84 1.84 0 0 1 0.97 1.61v6.99a1.84 1.84 0 0 1 -0.97 1.61l-5.61 3.13a2.07 2.07 0 0 1 -2.02 0l-5.61 -3.13a1.84 1.84 0 0 1 -0.97 -1.61V8.5A1.84 1.84 0 0 1 5.37 6.89z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.99 3.76a2.07 2.07 0 0 1 2.02 0l5.61 3.13a1.84 1.84 0 0 1 0.97 1.61v6.99a1.84 1.84 0 0 1 -0.97 1.61l-5.61 3.13a2.07 2.07 0 0 1 -2.02 0l-5.61 -3.13a1.84 1.84 0 0 1 -0.97 -1.61V8.5A1.84 1.84 0 0 1 5.37 6.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.99 3.76a2.07 2.07 0 0 1 2.02 0l5.61 3.13a1.84 1.84 0 0 1 0.97 1.61v6.99a1.84 1.84 0 0 1 -0.97 1.61l-5.61 3.13a2.07 2.07 0 0 1 -2.02 0l-5.61 -3.13a1.84 1.84 0 0 1 -0.97 -1.61V8.5A1.84 1.84 0 0 1 5.37 6.89z'/><path d='M4.87 7.63 12 11.54l7.13 -3.91M12 11.54V19.82'/><path d='M8.32 5.65l7.13 3.96'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
