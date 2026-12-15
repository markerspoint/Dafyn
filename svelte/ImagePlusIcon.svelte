<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.24 4.22h-3.83a4.79 4.79 0 0 0 -4.79 4.79v6.7a4.79 4.79 0 0 0 4.79 4.79h6.7a4.79 4.79 0 0 0 4.79 -4.79v-3.83'/><circle cx='8.89' cy='9.73' r='1.53'/><path d='M4.34 17.87l3.97 -3.78a1.53 1.53 0 0 1 2.11 0l4.93 4.74'/><path d='M17.27 3.5v6.23M14.15 6.61h6.23'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.89' cy='9.73' r='1.53' fill='black'/><path d='M4.34 17.87l3.97 -3.78a1.53 1.53 0 0 1 2.11 0l4.93 4.74'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.24 4.22h-3.83a4.79 4.79 0 0 0 -4.79 4.79v6.7a4.79 4.79 0 0 0 4.79 4.79h6.7a4.79 4.79 0 0 0 4.79 -4.79v-3.83H12.24z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.27 3.5v6.23M14.15 6.61h6.23'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.24 4.22h-3.83a4.79 4.79 0 0 0 -4.79 4.79v6.7a4.79 4.79 0 0 0 4.79 4.79h6.7a4.79 4.79 0 0 0 4.79 -4.79v-3.83H12.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.24 4.22h-3.83a4.79 4.79 0 0 0 -4.79 4.79v6.7a4.79 4.79 0 0 0 4.79 4.79h6.7a4.79 4.79 0 0 0 4.79 -4.79v-3.83'/><circle cx='8.89' cy='9.73' r='1.53'/><path d='M4.34 17.87l3.97 -3.78a1.53 1.53 0 0 1 2.11 0l4.93 4.74'/><path d='M17.27 3.5v6.23M14.15 6.61h6.23'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
