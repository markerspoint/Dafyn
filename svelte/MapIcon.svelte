<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.06c0 -0.59 0.37 -1.1 0.91 -1.28l3.38 -1.14a2.74 2.74 0 0 1 1.74 0l3.47 1.19a2.74 2.74 0 0 0 1.74 0l2.42 -0.82a1.37 1.37 0 0 1 1.83 1.28v10.65c0 0.59 -0.37 1.1 -0.91 1.28l-3.38 1.14a2.74 2.74 0 0 1 -1.74 0l-3.47 -1.19a2.74 2.74 0 0 0 -1.74 0l-2.42 0.82a1.37 1.37 0 0 1 -1.83 -1.28z'/><path d='M9.41 4.55v14.08M14.63 5.37v14.08'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.41 5.14v13.03M14.63 5.83v13.03' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.06c0 -0.59 0.37 -1.1 0.91 -1.28l3.38 -1.14a2.74 2.74 0 0 1 1.74 0l3.47 1.19a2.74 2.74 0 0 0 1.74 0l2.42 -0.82a1.37 1.37 0 0 1 1.83 1.28v10.65c0 0.59 -0.37 1.1 -0.91 1.28l-3.38 1.14a2.74 2.74 0 0 1 -1.74 0l-3.47 -1.19a2.74 2.74 0 0 0 -1.74 0l-2.42 0.82a1.37 1.37 0 0 1 -1.83 -1.28z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 7.06c0 -0.59 0.37 -1.1 0.91 -1.28l3.38 -1.14a2.74 2.74 0 0 1 1.74 0l3.47 1.19a2.74 2.74 0 0 0 1.74 0l2.42 -0.82a1.37 1.37 0 0 1 1.83 1.28v10.65c0 0.59 -0.37 1.1 -0.91 1.28l-3.38 1.14a2.74 2.74 0 0 1 -1.74 0l-3.47 -1.19a2.74 2.74 0 0 0 -1.74 0l-2.42 0.82a1.37 1.37 0 0 1 -1.83 -1.28z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.06c0 -0.59 0.37 -1.1 0.91 -1.28l3.38 -1.14a2.74 2.74 0 0 1 1.74 0l3.47 1.19a2.74 2.74 0 0 0 1.74 0l2.42 -0.82a1.37 1.37 0 0 1 1.83 1.28v10.65c0 0.59 -0.37 1.1 -0.91 1.28l-3.38 1.14a2.74 2.74 0 0 1 -1.74 0l-3.47 -1.19a2.74 2.74 0 0 0 -1.74 0l-2.42 0.82a1.37 1.37 0 0 1 -1.83 -1.28z'/><path d='M9.41 4.55v14.08M14.63 5.37v14.08'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
