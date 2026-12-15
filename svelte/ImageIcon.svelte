<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><circle cx='9' cy='8.75' r='1.75'/><path d='M4.5 17.75l4.4-4.2a1.6 1.6 0 0 1 2.2 0l5.4 5.2M14.25 16l1.45-1.35a1.6 1.6 0 0 1 2.2 0l2.35 2.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='8.75' r='1.75' fill='black'/><path d='M4.5 17.75l4.4-4.2a1.6 1.6 0 0 1 2.2 0l5.4 5.2M14.25 16l1.45-1.35a1.6 1.6 0 0 1 2.2 0l2.35 2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5'/><circle cx='9' cy='8.75' r='1.75'/><path d='M4.5 17.75l4.4-4.2a1.6 1.6 0 0 1 2.2 0l5.4 5.2M14.25 16l1.45-1.35a1.6 1.6 0 0 1 2.2 0l2.35 2.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
