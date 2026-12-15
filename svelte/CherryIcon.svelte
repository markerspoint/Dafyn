<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='16.75' r='3.75'/><circle cx='16.75' cy='17' r='3.75'/><path d='M7.25 13C8 9 10.5 5.75 14 3.75M16.75 13.25c-.25-3.75-1.25-7-2.75-9.5'/><path d='M14 3.75c1.75-1.1 3.9-1.1 6 .25-1.6 1.6-3.9 1.6-6-.25z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 16a2.25 2.25 0 0 1 1.25-1.25' stroke-width='1.6'/><path d='M14.75 16.25a2.25 2.25 0 0 1 1.25-1.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='16.75' r='3.75'/><circle cx='16.75' cy='17' r='3.75'/><path d='M14 3.75c1.75-1.1 3.9-1.1 6 .25-1.6 1.6-3.9 1.6-6-.25z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 13C8 9 10.5 5.75 14 3.75M16.75 13.25c-.25-3.75-1.25-7-2.75-9.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.25' cy='16.75' r='3.75'/><circle cx='16.75' cy='17' r='3.75'/><path d='M14 3.75c1.75-1.1 3.9-1.1 6 .25-1.6 1.6-3.9 1.6-6-.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.25' cy='16.75' r='3.75'/><circle cx='16.75' cy='17' r='3.75'/><path d='M7.25 13C8 9 10.5 5.75 14 3.75M16.75 13.25c-.25-3.75-1.25-7-2.75-9.5'/><path d='M14 3.75c1.75-1.1 3.9-1.1 6 .25-1.6 1.6-3.9 1.6-6-.25z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
