<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.5' y='3' width='10.5' height='9.5' rx='2.75'/><circle cx='6.25' cy='9' r='2.5'/><path d='M2.75 20.5v-2.25a3.75 3.75 0 0 1 3.75-3.75h0a3.75 3.75 0 0 1 3.75 3.75v2.25z'/><path d='M9.25 15.5l3.5-2.25'/><path d='M13.5 9.75l1.75-1.75 1.5 1.25 1.75-2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.5 9.75l1.75-1.75 1.5 1.25 1.75-2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.5' y='3' width='10.5' height='9.5' rx='2.75'/><circle cx='6.25' cy='9' r='2.5'/><path d='M2.75 20.5v-2.25a3.75 3.75 0 0 1 3.75-3.75h0a3.75 3.75 0 0 1 3.75 3.75v2.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 15.5l3.5-2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.5' y='3' width='10.5' height='9.5' rx='2.75'/><circle cx='6.25' cy='9' r='2.5'/><path d='M2.75 20.5v-2.25a3.75 3.75 0 0 1 3.75-3.75h0a3.75 3.75 0 0 1 3.75 3.75v2.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.5' y='3' width='10.5' height='9.5' rx='2.75'/><circle cx='6.25' cy='9' r='2.5'/><path d='M2.75 20.5v-2.25a3.75 3.75 0 0 1 3.75-3.75h0a3.75 3.75 0 0 1 3.75 3.75v2.25z'/><path d='M9.25 15.5l3.5-2.25'/><path d='M13.5 9.75l1.75-1.75 1.5 1.25 1.75-2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
