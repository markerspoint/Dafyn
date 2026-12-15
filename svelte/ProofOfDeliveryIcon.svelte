<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.36 11.31V6.72a2.76 2.76 0 0 0 -2.76 -2.76H6.26a2.76 2.76 0 0 0 -2.76 2.76v6.89a2.76 2.76 0 0 0 2.76 2.76h5.51'/><circle cx='16.82' cy='16.36' r='3.68'/><path d='M15.22 16.36l1.15 1.15 2.07 -2.3'/><path d='M9.93 3.96v3.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.96' width='12.86' height='12.41' rx='2.76'/><circle cx='16.82' cy='16.36' r='3.68'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.82' cy='16.36' r='5.28' stroke-width='1.5'/><path d='M15.22 16.36l1.15 1.15 2.07 -2.3' stroke-width='1.8'/><path d='M9.93 4.42v2.76' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.96' width='12.86' height='12.41' rx='2.76'/><circle cx='16.82' cy='16.36' r='3.68'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.96' width='12.86' height='12.41' rx='2.76'/><circle cx='16.82' cy='16.36' r='3.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.36 11.31V6.72a2.76 2.76 0 0 0 -2.76 -2.76H6.26a2.76 2.76 0 0 0 -2.76 2.76v6.89a2.76 2.76 0 0 0 2.76 2.76h5.51'/><circle cx='16.82' cy='16.36' r='3.68'/><path d='M15.22 16.36l1.15 1.15 2.07 -2.3'/><path d='M9.93 3.96v3.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
