<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 6.97c0 -1.51 3.02 -2.72 6.7 -2.72S18.7 5.46 18.7 6.97v10.05c0 1.51 -3.02 2.72 -6.7 2.72S5.3 18.54 5.3 17.03z'/><path d='M5.3 6.97c0 1.51 3.02 2.72 6.7 2.72S18.7 8.48 18.7 6.97'/><path d='M5.3 12c0 1.51 3.02 2.72 6.7 2.72S18.7 13.51 18.7 12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.3 6.97c0 -1.51 3.02 -2.72 6.7 -2.72S18.7 5.46 18.7 6.97v10.05c0 1.51 -3.02 2.72 -6.7 2.72S5.3 18.54 5.3 17.03z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 6.97c0 1.51 3.02 2.72 6.7 2.72S18.7 8.48 18.7 6.97' stroke-width='1.5'/><path d='M5.3 12c0 1.51 3.02 2.72 6.7 2.72S18.7 13.51 18.7 12' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 6.97c0 -1.51 3.02 -2.72 6.7 -2.72S18.7 5.46 18.7 6.97v10.05c0 1.51 -3.02 2.72 -6.7 2.72S5.3 18.54 5.3 17.03z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.3 6.97c0 -1.51 3.02 -2.72 6.7 -2.72S18.7 5.46 18.7 6.97v10.05c0 1.51 -3.02 2.72 -6.7 2.72S5.3 18.54 5.3 17.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.3 6.97c0 -1.51 3.02 -2.72 6.7 -2.72S18.7 5.46 18.7 6.97v10.05c0 1.51 -3.02 2.72 -6.7 2.72S5.3 18.54 5.3 17.03z'/><path d='M5.3 6.97c0 1.51 3.02 2.72 6.7 2.72S18.7 8.48 18.7 6.97'/><path d='M5.3 12c0 1.51 3.02 2.72 6.7 2.72S18.7 13.51 18.7 12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
