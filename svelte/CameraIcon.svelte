<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.17a2.86 2.86 0 0 1 2.86 -2.86h1.31l0.94 -1.55A1.22 1.22 0 0 1 10.37 5.27h3.26a1.22 1.22 0 0 1 1.02 0.49l0.94 1.55H16.89a2.86 2.86 0 0 1 2.86 2.86v5.71a2.86 2.86 0 0 1 -2.86 2.86H7.11A2.86 2.86 0 0 1 4.25 15.88z'/><circle cx='12' cy='12.82' r='2.86'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12.82' r='2.86'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.17a2.86 2.86 0 0 1 2.86 -2.86h1.31l0.94 -1.55A1.22 1.22 0 0 1 10.37 5.27h3.26a1.22 1.22 0 0 1 1.02 0.49l0.94 1.55H16.89a2.86 2.86 0 0 1 2.86 2.86v5.71a2.86 2.86 0 0 1 -2.86 2.86H7.11A2.86 2.86 0 0 1 4.25 15.88z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 10.17a2.86 2.86 0 0 1 2.86 -2.86h1.31l0.94 -1.55A1.22 1.22 0 0 1 10.37 5.27h3.26a1.22 1.22 0 0 1 1.02 0.49l0.94 1.55H16.89a2.86 2.86 0 0 1 2.86 2.86v5.71a2.86 2.86 0 0 1 -2.86 2.86H7.11A2.86 2.86 0 0 1 4.25 15.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 10.17a2.86 2.86 0 0 1 2.86 -2.86h1.31l0.94 -1.55A1.22 1.22 0 0 1 10.37 5.27h3.26a1.22 1.22 0 0 1 1.02 0.49l0.94 1.55H16.89a2.86 2.86 0 0 1 2.86 2.86v5.71a2.86 2.86 0 0 1 -2.86 2.86H7.11A2.86 2.86 0 0 1 4.25 15.88z'/><circle cx='12' cy='12.82' r='2.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
