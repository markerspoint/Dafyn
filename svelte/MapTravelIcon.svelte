<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.26 7.35a0.86 0.86 0 0 1 0.54 -0.8l3.76 -1.51 6.02 1.85 3.98 -1.59a0.86 0.86 0 0 1 1.18 0.8V16.65a0.86 0.86 0 0 1 -0.54 0.8L14.58 18.95l-6.02 -1.85-3.98 1.59A0.86 0.86 0 0 1 4.26 17.89z'/><path d='M8.56 5.12v12.05M14.58 6.84v12.05'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.26 7.35a0.86 0.86 0 0 1 0.54 -0.8l3.76 -1.51 6.02 1.85 3.98 -1.59a0.86 0.86 0 0 1 1.18 0.8V16.65a0.86 0.86 0 0 1 -0.54 0.8L14.58 18.95l-6.02 -1.85-3.98 1.59A0.86 0.86 0 0 1 4.26 17.89z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.56 5.12v12.05M14.58 6.84v12.05' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.26 7.35a0.86 0.86 0 0 1 0.54 -0.8l3.76 -1.51 6.02 1.85 3.98 -1.59a0.86 0.86 0 0 1 1.18 0.8V16.65a0.86 0.86 0 0 1 -0.54 0.8L14.58 18.95l-6.02 -1.85-3.98 1.59A0.86 0.86 0 0 1 4.26 17.89z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.26 7.35a0.86 0.86 0 0 1 0.54 -0.8l3.76 -1.51 6.02 1.85 3.98 -1.59a0.86 0.86 0 0 1 1.18 0.8V16.65a0.86 0.86 0 0 1 -0.54 0.8L14.58 18.95l-6.02 -1.85-3.98 1.59A0.86 0.86 0 0 1 4.26 17.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.26 7.35a0.86 0.86 0 0 1 0.54 -0.8l3.76 -1.51 6.02 1.85 3.98 -1.59a0.86 0.86 0 0 1 1.18 0.8V16.65a0.86 0.86 0 0 1 -0.54 0.8L14.58 18.95l-6.02 -1.85-3.98 1.59A0.86 0.86 0 0 1 4.26 17.89z'/><path d='M8.56 5.12v12.05M14.58 6.84v12.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
