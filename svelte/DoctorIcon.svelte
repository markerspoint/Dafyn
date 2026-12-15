<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.9' r='3.4'/><path d='M4.23 20.5v-1.46a5.83 5.83 0 0 1 5.83 -5.83h3.89a5.83 5.83 0 0 1 5.83 5.83v1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 15.15v3.89M10.06 17.1h3.89'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='6.9' r='3.4'/><path d='M4.23 20.5v-1.46a5.83 5.83 0 0 1 5.83 -5.83h3.89a5.83 5.83 0 0 1 5.83 5.83v1.46z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.15v3.89M10.06 17.1h3.89' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.9' r='3.4'/><path d='M4.23 20.5v-1.46a5.83 5.83 0 0 1 5.83 -5.83h3.89a5.83 5.83 0 0 1 5.83 5.83v1.46z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.9' r='3.4'/><path d='M4.23 20.5v-1.46a5.83 5.83 0 0 1 5.83 -5.83h3.89a5.83 5.83 0 0 1 5.83 5.83v1.46z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.9' r='3.4'/><path d='M4.23 20.5v-1.46a5.83 5.83 0 0 1 5.83 -5.83h3.89a5.83 5.83 0 0 1 5.83 5.83v1.46'/><path d='M12 15.15v3.89M10.06 17.1h3.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
