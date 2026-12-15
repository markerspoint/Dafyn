<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.59' r='2.1'/><path d='M9.9 9.09h4.19a1.4 1.4 0 0 1 1.4 1.3l0.47 5.92h-7.92l0.47 -5.92a1.4 1.4 0 0 1 1.4 -1.3z'/><path d='M15.03 10.72 17.12 6.53'/><rect x='5.95' y='16.31' width='12.11' height='4.19' rx='1.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='5.59' r='2.1'/><path d='M9.9 9.09h4.19a1.4 1.4 0 0 1 1.4 1.3l0.47 5.92h-7.92l0.47 -5.92a1.4 1.4 0 0 1 1.4 -1.3z'/><rect x='5.95' y='16.31' width='12.11' height='4.19' rx='1.4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 16.31h12.11' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.59' r='2.1'/><path d='M9.9 9.09h4.19a1.4 1.4 0 0 1 1.4 1.3l0.47 5.92h-7.92l0.47 -5.92a1.4 1.4 0 0 1 1.4 -1.3z'/><rect x='5.95' y='16.31' width='12.11' height='4.19' rx='1.4'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.03 10.72 17.12 6.53'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='5.59' r='2.1'/><path d='M9.9 9.09h4.19a1.4 1.4 0 0 1 1.4 1.3l0.47 5.92h-7.92l0.47 -5.92a1.4 1.4 0 0 1 1.4 -1.3z'/><rect x='5.95' y='16.31' width='12.11' height='4.19' rx='1.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='5.59' r='2.1'/><path d='M9.9 9.09h4.19a1.4 1.4 0 0 1 1.4 1.3l0.47 5.92h-7.92l0.47 -5.92a1.4 1.4 0 0 1 1.4 -1.3z'/><path d='M15.03 10.72 17.12 6.53'/><rect x='5.95' y='16.31' width='12.11' height='4.19' rx='1.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
