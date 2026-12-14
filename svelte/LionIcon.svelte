<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.77 5.3A2.9 2.9 0 0 1 18.7 9.23A2.9 2.9 0 0 1 18.7 14.77A2.9 2.9 0 0 1 14.77 18.7A2.9 2.9 0 0 1 9.23 18.7A2.9 2.9 0 0 1 5.3 14.77A2.9 2.9 0 0 1 5.3 9.23A2.9 2.9 0 0 1 9.23 5.3A2.9 2.9 0 0 1 14.77 5.3z'/><circle cx='12' cy='12.75' r='4.5'/><path d='M8.28 10.22A1.5 1.5 0 1 1 10.1 8.67M13.9 8.67A1.5 1.5 0 1 1 15.72 10.22'/><path d='M11 14.5h2l-1 1.1z'/><path d='M10.25 12v0.01M13.75 12v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12.75' r='4.5'/><path d='M8.28 10.22A1.5 1.5 0 1 1 10.1 8.67M13.9 8.67A1.5 1.5 0 1 1 15.72 10.22'/><path d='M11 14.5h2l-1 1.1z'/><path d='M10.25 12v0.01M13.75 12v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.77 5.3A2.9 2.9 0 0 1 18.7 9.23A2.9 2.9 0 0 1 18.7 14.77A2.9 2.9 0 0 1 14.77 18.7A2.9 2.9 0 0 1 9.23 18.7A2.9 2.9 0 0 1 5.3 14.77A2.9 2.9 0 0 1 5.3 9.23A2.9 2.9 0 0 1 9.23 5.3A2.9 2.9 0 0 1 14.77 5.3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M14.77 5.3A2.9 2.9 0 0 1 18.7 9.23A2.9 2.9 0 0 1 18.7 14.77A2.9 2.9 0 0 1 14.77 18.7A2.9 2.9 0 0 1 9.23 18.7A2.9 2.9 0 0 1 5.3 14.77A2.9 2.9 0 0 1 5.3 9.23A2.9 2.9 0 0 1 9.23 5.3A2.9 2.9 0 0 1 14.77 5.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.77 5.3A2.9 2.9 0 0 1 18.7 9.23A2.9 2.9 0 0 1 18.7 14.77A2.9 2.9 0 0 1 14.77 18.7A2.9 2.9 0 0 1 9.23 18.7A2.9 2.9 0 0 1 5.3 14.77A2.9 2.9 0 0 1 5.3 9.23A2.9 2.9 0 0 1 9.23 5.3A2.9 2.9 0 0 1 14.77 5.3z'/><circle cx='12' cy='12.75' r='4.5'/><path d='M8.28 10.22A1.5 1.5 0 1 1 10.1 8.67M13.9 8.67A1.5 1.5 0 1 1 15.72 10.22'/><path d='M11 14.5h2l-1 1.1z'/><path d='M10.25 12v0.01M13.75 12v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
