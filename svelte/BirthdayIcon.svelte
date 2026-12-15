<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12' width='16' height='8.5' rx='3'/><path d='M4 15.75c1.33 1 2.67 1 4 0s2.67-1 4 0 2.67 1 4 0 2.67-1 4 0'/><path d='M9 12V9M15 12V9'/><path d='M9 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25zM15 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 15.75c1.33 1 2.67 1 4 0s2.67-1 4 0 2.67 1 4 0 2.67-1 4 0' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12' width='16' height='8.5' rx='3'/><path d='M9 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25zM15 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 12V9M15 12V9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='12' width='16' height='8.5' rx='3'/><path d='M9 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25zM15 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='12' width='16' height='8.5' rx='3'/><path d='M4 15.75c1.33 1 2.67 1 4 0s2.67-1 4 0 2.67 1 4 0 2.67-1 4 0'/><path d='M9 12V9M15 12V9'/><path d='M9 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25zM15 3.25c.75.9 1.25 1.6 1.25 2.25a1.25 1.25 0 0 1-2.5 0c0-.65.5-1.35 1.25-2.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
