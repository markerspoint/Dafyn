<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 12.25V8.5a4.5 4.5 0 0 0-4.5-4.5H8A4.5 4.5 0 0 0 3.5 8.5v8.5A4.5 4.5 0 0 0 8 21.5h4.25'/><circle cx='14.75' cy='9' r='1.75'/><path d='M4.5 18l3.9-3.75a1.6 1.6 0 0 1 2.2 0l2.4 2.3'/><path d='M18 15.75v5.5M15.25 18.5h5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='18' cy='18.5' r='5' fill='black' stroke='none'/><circle cx='14.75' cy='9' r='1.75' fill='black'/><path d='M4.5 18l3.9-3.75a1.6 1.6 0 0 1 2.2 0l2.4 2.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4' width='17' height='17.5' rx='4.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18 15.75v5.5M15.25 18.5h5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4' width='17' height='17.5' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 12.25V8.5a4.5 4.5 0 0 0-4.5-4.5H8A4.5 4.5 0 0 0 3.5 8.5v8.5A4.5 4.5 0 0 0 8 21.5h4.25'/><circle cx='14.75' cy='9' r='1.75'/><path d='M4.5 18l3.9-3.75a1.6 1.6 0 0 1 2.2 0l2.4 2.3'/><path d='M18 15.75v5.5M15.25 18.5h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
