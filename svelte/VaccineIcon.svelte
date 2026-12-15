<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.55' y='3.5' width='6.89' height='3.45' rx='1.38'/><path d='M9.7 6.95h4.59v1.15c2.07 0.46 3.22 1.84 3.22 3.91v5.74a2.76 2.76 0 0 1 -2.76 2.76h-5.51a2.76 2.76 0 0 1 -2.76 -2.76V12c0 -2.07 1.15 -3.45 3.22 -3.91z'/><path d='M6.49 13.15h11.03'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='8.55' y='3.5' width='6.89' height='3.45' rx='1.38'/><path d='M9.7 6.95h4.59v1.15c2.07 0.46 3.22 1.84 3.22 3.91v5.74a2.76 2.76 0 0 1 -2.76 2.76h-5.51a2.76 2.76 0 0 1 -2.76 -2.76V12c0 -2.07 1.15 -3.45 3.22 -3.91z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 7.18h6.43' stroke-width='1.4'/><path d='M6.49 13.15h11.03' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.55' y='3.5' width='6.89' height='3.45' rx='1.38'/><path d='M9.7 6.95h4.59v1.15c2.07 0.46 3.22 1.84 3.22 3.91v5.74a2.76 2.76 0 0 1 -2.76 2.76h-5.51a2.76 2.76 0 0 1 -2.76 -2.76V12c0 -2.07 1.15 -3.45 3.22 -3.91z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='8.55' y='3.5' width='6.89' height='3.45' rx='1.38'/><path d='M9.7 6.95h4.59v1.15c2.07 0.46 3.22 1.84 3.22 3.91v5.74a2.76 2.76 0 0 1 -2.76 2.76h-5.51a2.76 2.76 0 0 1 -2.76 -2.76V12c0 -2.07 1.15 -3.45 3.22 -3.91z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.55' y='3.5' width='6.89' height='3.45' rx='1.38'/><path d='M9.7 6.95h4.59v1.15c2.07 0.46 3.22 1.84 3.22 3.91v5.74a2.76 2.76 0 0 1 -2.76 2.76h-5.51a2.76 2.76 0 0 1 -2.76 -2.76V12c0 -2.07 1.15 -3.45 3.22 -3.91z'/><path d='M6.49 13.15h11.03'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
