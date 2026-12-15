<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 7.75h6.5M10 7.75v3L5.1 18.2a1.5 1.5 0 0 0 1.25 2.3h11.3a1.5 1.5 0 0 0 1.25-2.3L14 10.75v-3'/><path d='M7.5 15h9'/><circle cx='10.5' cy='4' r='1.25' fill='currentColor'/><circle cx='14.5' cy='3' r='.75' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 15h7' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 7.75v3L5.1 18.2a1.5 1.5 0 0 0 1.25 2.3h11.3a1.5 1.5 0 0 0 1.25-2.3L14 10.75v-3z'/><circle cx='10.5' cy='4' r='1.25' fill='currentColor'/><circle cx='14.5' cy='3' r='.75' fill='currentColor'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 7.75h6.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 7.75v3L5.1 18.2a1.5 1.5 0 0 0 1.25 2.3h11.3a1.5 1.5 0 0 0 1.25-2.3L14 10.75v-3z'/><circle cx='10.5' cy='4' r='1.25' fill='currentColor'/><circle cx='14.5' cy='3' r='.75' fill='currentColor'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 7.75h6.5M10 7.75v3L5.1 18.2a1.5 1.5 0 0 0 1.25 2.3h11.3a1.5 1.5 0 0 0 1.25-2.3L14 10.75v-3'/><path d='M7.5 15h9'/><circle cx='10.5' cy='4' r='1.25' fill='currentColor'/><circle cx='14.5' cy='3' r='.75' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
