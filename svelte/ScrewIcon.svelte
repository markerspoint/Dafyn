<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.95' y='3.5' width='10.11' height='3.68' rx='1.84'/><path d='M9.7 7.18h4.59v8.73L12 20.5l-2.3 -4.59z'/><path d='M9.7 10.85l4.59 -1.38M9.7 14.07l4.59 -1.38'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.95' y='3.5' width='10.11' height='3.68' rx='1.84'/><path d='M9.7 7.18h4.59v8.73L12 20.5l-2.3 -4.59z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.7 10.85l4.59 -1.38M9.7 14.07l4.59 -1.38' stroke-width='1.5'/><path d='M9.93 7.18h4.14' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.95' y='3.5' width='10.11' height='3.68' rx='1.84'/><path d='M9.7 7.18h4.59v8.73L12 20.5l-2.3 -4.59z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.95' y='3.5' width='10.11' height='3.68' rx='1.84'/><path d='M9.7 7.18h4.59v8.73L12 20.5l-2.3 -4.59z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.95' y='3.5' width='10.11' height='3.68' rx='1.84'/><path d='M9.7 7.18h4.59v8.73L12 20.5l-2.3 -4.59z'/><path d='M9.7 10.85l4.59 -1.38M9.7 14.07l4.59 -1.38'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
