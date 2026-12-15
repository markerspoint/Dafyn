<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9.12'/><path d='M3.13 12h17.72M12 2.88c-2.5 2.5 -3.76 5.53 -3.76 9.12s1.26 6.62 3.76 9.12M12 2.88c2.5 2.5 3.76 5.53 3.76 9.12s-1.26 6.62 -3.76 9.12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='12' r='8.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 12h16.51M12 3.5c-2.33 2.33 -3.5 5.15 -3.5 8.5s1.17 6.17 3.5 8.5M12 3.5c2.33 2.33 3.5 5.15 3.5 8.5s-1.17 6.17 -3.5 8.5' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='9.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='9.12'/><path d='M3.13 12h17.72M12 2.88c-2.5 2.5 -3.76 5.53 -3.76 9.12s1.26 6.62 3.76 9.12M12 2.88c2.5 2.5 3.76 5.53 3.76 9.12s-1.26 6.62 -3.76 9.12'/></g>", "color": "<g fill=\"#fbcfe8\" stroke=\"none\"><circle cx='12' cy='12' r='8.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 12h16.51M12 3.5c-2.33 2.33 -3.5 5.15 -3.5 8.5s1.17 6.17 3.5 8.5M12 3.5c2.33 2.33 3.5 5.15 3.5 8.5s-1.17 6.17 -3.5 8.5' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
