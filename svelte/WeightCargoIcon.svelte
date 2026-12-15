<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.2 8.5h9.6a2 2 0 0 1 1.95 1.55l1.7 7.5a2.5 2.5 0 0 1-2.45 2.95H6a2.5 2.5 0 0 1-2.45-2.95l1.7-7.5A2 2 0 0 1 7.2 8.5z'/><circle cx='12' cy='5.25' r='2.25'/><path d='M9.5 14.5h5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 14.5h5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.2 8.5h9.6a2 2 0 0 1 1.95 1.55l1.7 7.5a2.5 2.5 0 0 1-2.45 2.95H6a2.5 2.5 0 0 1-2.45-2.95l1.7-7.5A2 2 0 0 1 7.2 8.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.25' r='2.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.2 8.5h9.6a2 2 0 0 1 1.95 1.55l1.7 7.5a2.5 2.5 0 0 1-2.45 2.95H6a2.5 2.5 0 0 1-2.45-2.95l1.7-7.5A2 2 0 0 1 7.2 8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.2 8.5h9.6a2 2 0 0 1 1.95 1.55l1.7 7.5a2.5 2.5 0 0 1-2.45 2.95H6a2.5 2.5 0 0 1-2.45-2.95l1.7-7.5A2 2 0 0 1 7.2 8.5z'/><circle cx='12' cy='5.25' r='2.25'/><path d='M9.5 14.5h5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
