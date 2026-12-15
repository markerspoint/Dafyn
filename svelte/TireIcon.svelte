<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><circle cx='12' cy='12' r='3.25'/><path d='M17.77 14.39L18.24 14.58M14.39 17.77L14.58 18.24M9.61 17.77L9.42 18.24M6.23 14.39L5.76 14.58M6.23 9.61L5.76 9.42M9.61 6.23L9.42 5.76M14.39 6.23L14.58 5.76M17.77 9.61L18.24 9.42'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3.25'/><path d='M17.77 14.39L18.24 14.58M14.39 17.77L14.58 18.24M9.61 17.77L9.42 18.24M6.23 14.39L5.76 14.58M6.23 9.61L5.76 9.42M9.61 6.23L9.42 5.76M14.39 6.23L14.58 5.76M17.77 9.61L18.24 9.42' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='8.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><circle cx='12' cy='12' r='3.25'/><path d='M17.77 14.39L18.24 14.58M14.39 17.77L14.58 18.24M9.61 17.77L9.42 18.24M6.23 14.39L5.76 14.58M6.23 9.61L5.76 9.42M9.61 6.23L9.42 5.76M14.39 6.23L14.58 5.76M17.77 9.61L18.24 9.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
