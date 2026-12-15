<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.62' cy='7.47' r='3.63'/><path d='M3.5 19.26v-0.23A5.44 5.44 0 0 1 8.94 13.59H11.2'/><rect x='13.24' y='15.4' width='7.25' height='4.76' rx='1.59'/><path d='M15.06 15.4v-1.36a1.81 1.81 0 0 1 3.63 0v1.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='9.62' cy='7.47' r='3.63'/><path d='M3.5 19.03A5.44 5.44 0 0 1 8.94 13.59H12.56v5.67H3.5z'/><rect x='13.24' y='15.4' width='7.25' height='4.76' rx='1.59'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.24 15.4v-1.36a3.63 3.63 0 0 1 7.25 0v1.36M11.88 14.72v5.89' stroke-width='1.6'/><path d='M16.87 17.44v0.68'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.62' cy='7.47' r='3.63'/><path d='M3.5 19.03A5.44 5.44 0 0 1 8.94 13.59H12.56v5.67H3.5z'/><rect x='13.24' y='15.4' width='7.25' height='4.76' rx='1.59'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.06 15.4v-1.36a1.81 1.81 0 0 1 3.63 0v1.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.62' cy='7.47' r='3.63'/><path d='M3.5 19.03A5.44 5.44 0 0 1 8.94 13.59H12.56v5.67H3.5z'/><rect x='13.24' y='15.4' width='7.25' height='4.76' rx='1.59'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.62' cy='7.47' r='3.63'/><path d='M3.5 19.26v-0.23A5.44 5.44 0 0 1 8.94 13.59H11.2'/><rect x='13.24' y='15.4' width='7.25' height='4.76' rx='1.59'/><path d='M15.06 15.4v-1.36a1.81 1.81 0 0 1 3.63 0v1.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
