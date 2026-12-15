<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.78 3.5h6.31v10.2l4.61 2.19a2.43 2.43 0 0 1 1.46 2.19v0.97a1.46 1.46 0 0 1 -1.46 1.46H6.3A1.46 1.46 0 0 1 4.84 19.04V5.44a1.94 1.94 0 0 1 1.94 -1.94z'/><path d='M4.84 7.38h8.26M4.84 17.58h14.33'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.78 3.5h6.31v10.2l4.61 2.19a2.43 2.43 0 0 1 1.46 2.19v0.97a1.46 1.46 0 0 1 -1.46 1.46H6.3A1.46 1.46 0 0 1 4.84 19.04V5.44a1.94 1.94 0 0 1 1.94 -1.94z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.84 7.38h8.26M4.84 17.58h14.33'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.78 3.5h6.31v10.2l4.61 2.19a2.43 2.43 0 0 1 1.46 2.19v0.97a1.46 1.46 0 0 1 -1.46 1.46H6.3A1.46 1.46 0 0 1 4.84 19.04V5.44a1.94 1.94 0 0 1 1.94 -1.94z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.78 3.5h6.31v10.2l4.61 2.19a2.43 2.43 0 0 1 1.46 2.19v0.97a1.46 1.46 0 0 1 -1.46 1.46H6.3A1.46 1.46 0 0 1 4.84 19.04V5.44a1.94 1.94 0 0 1 1.94 -1.94z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.78 3.5h6.31v10.2l4.61 2.19a2.43 2.43 0 0 1 1.46 2.19v0.97a1.46 1.46 0 0 1 -1.46 1.46H6.3A1.46 1.46 0 0 1 4.84 19.04V5.44a1.94 1.94 0 0 1 1.94 -1.94z'/><path d='M4.84 7.38h8.26M4.84 17.58h14.33'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
