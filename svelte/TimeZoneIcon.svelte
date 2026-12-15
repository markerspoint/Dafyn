<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.63 17.53A7.04 7.04 0 1 1 17.53 9.63'/><path d='M3.5 10.55h13.11M10.55 3.5c-2.33 1.94 -3.4 4.37 -3.4 7.04s1.07 5.1 3.4 7.04M10.55 3.5c2.33 1.94 3.4 4.37 3.4 7.04'/><circle cx='16.62' cy='16.62' r='3.89'/><path d='M16.62 14.67v1.94l1.21 0.97'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='10.55' cy='10.55' r='7.04'/><circle cx='16.62' cy='16.62' r='3.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.55h13.11M10.55 3.5c-2.33 1.94 -3.4 4.37 -3.4 7.04s1.07 5.1 3.4 7.04M10.55 3.5c2.33 1.94 3.4 4.37 3.4 7.04' stroke-width='1.5'/><circle cx='16.62' cy='16.62' r='5.59' stroke-width='2'/><path d='M16.62 14.67v1.94l1.21 0.97'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.55' cy='10.55' r='7.04'/><circle cx='16.62' cy='16.62' r='3.89'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.55' cy='10.55' r='7.04'/><circle cx='16.62' cy='16.62' r='3.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.63 17.53A7.04 7.04 0 1 1 17.53 9.63'/><path d='M3.5 10.55h13.11M10.55 3.5c-2.33 1.94 -3.4 4.37 -3.4 7.04s1.07 5.1 3.4 7.04M10.55 3.5c2.33 1.94 3.4 4.37 3.4 7.04'/><circle cx='16.62' cy='16.62' r='3.89'/><path d='M16.62 14.67v1.94l1.21 0.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
