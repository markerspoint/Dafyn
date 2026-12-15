<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.37'/><path d='M9.09 7.75V5.29a1.79 1.79 0 0 1 1.79 -1.79h2.24a1.79 1.79 0 0 1 1.79 1.79v2.46'/><path d='M9.09 16.25v2.46a1.79 1.79 0 0 0 1.79 1.79h2.24a1.79 1.79 0 0 0 1.79 -1.79v-2.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 9.54V12l1.57 1.12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='12' r='5.37'/><rect x='9.09' y='3.5' width='5.82' height='4.47' rx='1.79'/><rect x='9.09' y='16.03' width='5.82' height='4.47' rx='1.79'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.54V12l1.57 1.12'/><path d='M8.42 7.3h7.16M8.42 16.7h7.16' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.37'/><rect x='9.09' y='3.5' width='5.82' height='4.47' rx='1.79'/><rect x='9.09' y='16.03' width='5.82' height='4.47' rx='1.79'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='5.37'/><rect x='9.09' y='3.5' width='5.82' height='4.47' rx='1.79'/><rect x='9.09' y='16.03' width='5.82' height='4.47' rx='1.79'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.37'/><path d='M9.09 7.75V5.29a1.79 1.79 0 0 1 1.79 -1.79h2.24a1.79 1.79 0 0 1 1.79 1.79v2.46'/><path d='M9.09 16.25v2.46a1.79 1.79 0 0 0 1.79 1.79h2.24a1.79 1.79 0 0 0 1.79 -1.79v-2.46'/><path d='M12 9.54V12l1.57 1.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
