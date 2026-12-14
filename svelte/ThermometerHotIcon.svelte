<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 14V5.25a2.25 2.25 0 0 1 4.5 0V14a3.75 3.75 0 1 1-4.5 0z'/><path d='M8.5 17V7.5'/><path d='M15.5 3.5c-1.25 1.5 1.25 3 0 4.5s1.25 3 0 4.5M19.5 3.5c-1.25 1.5 1.25 3 0 4.5s1.25 3 0 4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 17V7.5'/><circle cx='8.5' cy='17' r='1.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 14V5.25a2.25 2.25 0 0 1 4.5 0V14a3.75 3.75 0 1 1-4.5 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.5 3.5c-1.25 1.5 1.25 3 0 4.5s1.25 3 0 4.5M19.5 3.5c-1.25 1.5 1.25 3 0 4.5s1.25 3 0 4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M6.25 14V5.25a2.25 2.25 0 0 1 4.5 0V14a3.75 3.75 0 1 1-4.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 14V5.25a2.25 2.25 0 0 1 4.5 0V14a3.75 3.75 0 1 1-4.5 0z'/><path d='M8.5 17V7.5'/><path d='M15.5 3.5c-1.25 1.5 1.25 3 0 4.5s1.25 3 0 4.5M19.5 3.5c-1.25 1.5 1.25 3 0 4.5s1.25 3 0 4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
