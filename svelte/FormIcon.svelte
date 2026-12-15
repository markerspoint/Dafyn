<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.11' y='3.5' width='13.78' height='17' rx='3.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='8.09' y='6.49' width='7.81' height='2.76' rx='1.15'/><rect x='8.09' y='12' width='7.81' height='2.76' rx='1.15'/><path d='M8.55 17.74h3.22'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.11' y='3.5' width='13.78' height='17' rx='3.68'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.09' y='6.49' width='7.81' height='2.76' rx='1.15' stroke-width='1.6'/><rect x='8.09' y='12' width='7.81' height='2.76' rx='1.15' stroke-width='1.6'/><path d='M8.55 17.74h3.22' stroke-width='2.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.11' y='3.5' width='13.78' height='17' rx='3.68'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.11' y='3.5' width='13.78' height='17' rx='3.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.11' y='3.5' width='13.78' height='17' rx='3.68'/><rect x='8.09' y='6.49' width='7.81' height='2.76' rx='1.15'/><rect x='8.09' y='12' width='7.81' height='2.76' rx='1.15'/><path d='M8.55 17.74h3.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
