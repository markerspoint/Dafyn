<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.56 18.68V8.94A5.44 5.44 0 0 1 17.44 8.94V10.07a1.81 1.81 0 0 1 -3.63 0V8.94a1.81 1.81 0 0 0 -3.63 0v9.75a1.81 1.81 0 0 1 -3.63 0z'/><path d='M6.56 14.15l3.63 -1.81M6.56 17.78l3.63 -1.81M13.81 7.8l3.63 -1.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.56 18.68V8.94A5.44 5.44 0 0 1 17.44 8.94V10.07a1.81 1.81 0 0 1 -3.63 0V8.94a1.81 1.81 0 0 0 -3.63 0v9.75a1.81 1.81 0 0 1 -3.63 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 13.74l1.99 -1M7.38 17.37l1.99 -1M14.63 7.49l1.99 -0.73' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.56 18.68V8.94A5.44 5.44 0 0 1 17.44 8.94V10.07a1.81 1.81 0 0 1 -3.63 0V8.94a1.81 1.81 0 0 0 -3.63 0v9.75a1.81 1.81 0 0 1 -3.63 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.56 18.68V8.94A5.44 5.44 0 0 1 17.44 8.94V10.07a1.81 1.81 0 0 1 -3.63 0V8.94a1.81 1.81 0 0 0 -3.63 0v9.75a1.81 1.81 0 0 1 -3.63 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.56 18.68V8.94A5.44 5.44 0 0 1 17.44 8.94V10.07a1.81 1.81 0 0 1 -3.63 0V8.94a1.81 1.81 0 0 0 -3.63 0v9.75a1.81 1.81 0 0 1 -3.63 0z'/><path d='M6.56 14.15l3.63 -1.81M6.56 17.78l3.63 -1.81M13.81 7.8l3.63 -1.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
