<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.24c0.94 -0.85 1.89 -0.85 2.83 0s1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0v0.24a7.32 7.32 0 0 1 -7.32 7.32h-2.36A7.32 7.32 0 0 1 3.5 12.48z'/><path d='M9.64 10.59 18.14 4.21M12 11.06 20.03 6.34'/><path d='M7.75 15.55h8.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 15.55h8.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.24c0.94 -0.85 1.89 -0.85 2.83 0s1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0v0.24a7.32 7.32 0 0 1 -7.32 7.32h-2.36A7.32 7.32 0 0 1 3.5 12.48z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.64 10.59 18.14 4.21M12 11.06 20.03 6.34'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12.24c0.94 -0.85 1.89 -0.85 2.83 0s1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0v0.24a7.32 7.32 0 0 1 -7.32 7.32h-2.36A7.32 7.32 0 0 1 3.5 12.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.24c0.94 -0.85 1.89 -0.85 2.83 0s1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0 1.89 -0.85 2.83 0 1.89 0.85 2.83 0v0.24a7.32 7.32 0 0 1 -7.32 7.32h-2.36A7.32 7.32 0 0 1 3.5 12.48z'/><path d='M9.64 10.59 18.14 4.21M12 11.06 20.03 6.34'/><path d='M7.75 15.55h8.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
