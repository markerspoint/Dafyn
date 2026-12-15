<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 4.65h7.35a2.53 2.53 0 0 1 2.53 2.53v0.69A2.53 2.53 0 0 1 13.38 10.39h-1.61l-1.52 8.32A1.61 1.61 0 0 1 8.67 20.04H7.96a1.15 1.15 0 0 1 -1.13 -1.35L8.32 10.39H6.03a2.53 2.53 0 0 1 -2.53 -2.53V7.18A2.53 2.53 0 0 1 6.03 4.65z'/><path d='M18.66 7.54h1.84M18.43 4.65l1.61 -0.69M18.43 10.39l1.61 0.69'/><path d='M6.72 7.54h5.05'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.72 7.54h5.05' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 4.65h7.35a2.53 2.53 0 0 1 2.53 2.53v0.69A2.53 2.53 0 0 1 13.38 10.39h-1.61l-1.52 8.32A1.61 1.61 0 0 1 8.67 20.04H7.96a1.15 1.15 0 0 1 -1.13 -1.35L8.32 10.39H6.03a2.53 2.53 0 0 1 -2.53 -2.53V7.18A2.53 2.53 0 0 1 6.03 4.65z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.66 7.54h1.84M18.43 4.65l1.61 -0.69M18.43 10.39l1.61 0.69'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.03 4.65h7.35a2.53 2.53 0 0 1 2.53 2.53v0.69A2.53 2.53 0 0 1 13.38 10.39h-1.61l-1.52 8.32A1.61 1.61 0 0 1 8.67 20.04H7.96a1.15 1.15 0 0 1 -1.13 -1.35L8.32 10.39H6.03a2.53 2.53 0 0 1 -2.53 -2.53V7.18A2.53 2.53 0 0 1 6.03 4.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 4.65h7.35a2.53 2.53 0 0 1 2.53 2.53v0.69A2.53 2.53 0 0 1 13.38 10.39h-1.61l-1.52 8.32A1.61 1.61 0 0 1 8.67 20.04H7.96a1.15 1.15 0 0 1 -1.13 -1.35L8.32 10.39H6.03a2.53 2.53 0 0 1 -2.53 -2.53V7.18A2.53 2.53 0 0 1 6.03 4.65z'/><path d='M18.66 7.54h1.84M18.43 4.65l1.61 -0.69M18.43 10.39l1.61 0.69'/><path d='M6.72 7.54h5.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
