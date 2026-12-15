<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.74' y='3.5' width='6.52' height='6.05' rx='2.1'/><circle cx='16.08' cy='16.3' r='4.19'/><path d='M7 10.02v3.96a2.33 2.33 0 0 0 2.33 2.33h1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.22 16.3l1.3 1.3 2.42 -2.56'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.74' y='3.5' width='6.52' height='6.05' rx='2.1'/><circle cx='16.08' cy='16.3' r='4.19'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.22 16.3l1.3 1.3 2.42 -2.56' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.74' y='3.5' width='6.52' height='6.05' rx='2.1'/><circle cx='16.08' cy='16.3' r='4.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 10.02v3.96a2.33 2.33 0 0 0 2.33 2.33h1.16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.74' y='3.5' width='6.52' height='6.05' rx='2.1'/><circle cx='16.08' cy='16.3' r='4.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.74' y='3.5' width='6.52' height='6.05' rx='2.1'/><circle cx='16.08' cy='16.3' r='4.19'/><path d='M14.22 16.3l1.3 1.3 2.42 -2.56'/><path d='M7 10.02v3.96a2.33 2.33 0 0 0 2.33 2.33h1.16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
