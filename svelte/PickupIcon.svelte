<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 17H4.5a2 2 0 0 1-2-2v-3a1.5 1.5 0 0 1 1.5-1.5H10V8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 1.6.8l2.6 3.7 1.1.4a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2H19M10 17h5'/><circle cx='8' cy='17' r='2'/><circle cx='17' cy='17' r='2'/><path d='M10 10.5v3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='17' r='2' stroke-width='5' fill='black'/><circle cx='17' cy='17' r='2' stroke-width='5' fill='black'/><path d='M10 10.5v2.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2v-3a1.5 1.5 0 0 1 1.5-1.5H10V8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 1.6.8l2.6 3.7 1.1.4a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 17a2 2 0 0 1-2-2v-3a1.5 1.5 0 0 1 1.5-1.5H10V8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 1.6.8l2.6 3.7 1.1.4a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 17H4.5a2 2 0 0 1-2-2v-3a1.5 1.5 0 0 1 1.5-1.5H10V8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 1.6.8l2.6 3.7 1.1.4a2 2 0 0 1 1.3 1.9V15a2 2 0 0 1-2 2H19M10 17h5'/><circle cx='8' cy='17' r='2'/><circle cx='17' cy='17' r='2'/><path d='M10 10.5v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
