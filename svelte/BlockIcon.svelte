<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9.12'/><path d='M5.63 18.37 18.37 5.63'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='12' r='8.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.07 17.93 17.93 6.07' stroke-width='2.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='9.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9.12'/><path d='M5.63 18.37 18.37 5.63'/></g>", "color": "<g fill=\"#ffffff\" stroke=\"none\"><circle cx='12' cy='12' r='8.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.07 17.93 17.93 6.07' stroke-width='2.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#fca5a5\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g><g fill=\"#ef4444\" stroke=\"none\"><path d='M2.5 12Q2.5 10.1 3.2 8.3Q4 6.6 5.3 5.3Q6.6 4 8.3 3.2Q10.1 2.5 12 2.5Q13.9 2.5 15.7 3.2Q17.2 3.9 18.4 5Q18.2 4.9 17.9 4.9Q17.7 4.9 17.5 5Q17.3 5.1 17.1 5.2L5.2 17.1Q5.1 17.3 5 17.5Q4.9 17.7 4.9 17.9Q4.9 18.2 5 18.4Q3.9 17.2 3.2 15.7Q2.5 13.9 2.5 12Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
