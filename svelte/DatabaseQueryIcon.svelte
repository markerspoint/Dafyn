<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6c0-1.5 2.9-2.75 6.5-2.75s6.5 1.25 6.5 2.75v3.75M3.5 6v11.5c0 1.5 2.9 2.75 6.5 2.75.75 0 1.5-.05 2.15-.15'/><path d='M3.5 6c0 1.5 2.9 2.75 6.5 2.75s6.5-1.25 6.5-2.75'/><circle cx='16.5' cy='15.75' r='3.25'/><path d='M18.9 18.15 21 20.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6c0 1.5 2.9 2.75 6.5 2.75s6.5-1.25 6.5-2.75' stroke-width='1.5'/><circle cx='16.5' cy='15.75' r='3.25' fill='black' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6c0-1.5 2.9-2.75 6.5-2.75s6.5 1.25 6.5 2.75v11.5c0 1.5-2.9 2.75-6.5 2.75s-6.5-1.25-6.5-2.75z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.5' cy='15.75' r='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.5' cy='15.75' r='3.25'/><path d='M18.9 18.15 21 20.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6c0-1.5 2.9-2.75 6.5-2.75s6.5 1.25 6.5 2.75v11.5c0 1.5-2.9 2.75-6.5 2.75s-6.5-1.25-6.5-2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6c0-1.5 2.9-2.75 6.5-2.75s6.5 1.25 6.5 2.75v3.75M3.5 6v11.5c0 1.5 2.9 2.75 6.5 2.75.75 0 1.5-.05 2.15-.15'/><path d='M3.5 6c0 1.5 2.9 2.75 6.5 2.75s6.5-1.25 6.5-2.75'/><circle cx='16.5' cy='15.75' r='3.25'/><path d='M18.9 18.15 21 20.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
