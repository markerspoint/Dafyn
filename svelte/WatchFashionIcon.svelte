<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6'/><path d='M8.75 7.25V4.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v2.75'/><path d='M8.75 16.75v2.75a2 2 0 0 0 2 2h2.5a2 2 0 0 0 2-2v-2.75'/><path d='M12 9.25V12l1.75 1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.25V12l1.75 1.25'/><path d='M8 6.75h8M8 17.25h8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6'/><rect x='8.75' y='2.5' width='6.5' height='5' rx='2'/><rect x='8.75' y='16.5' width='6.5' height='5' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='6'/><rect x='8.75' y='2.5' width='6.5' height='5' rx='2'/><rect x='8.75' y='16.5' width='6.5' height='5' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6'/><path d='M8.75 7.25V4.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v2.75'/><path d='M8.75 16.75v2.75a2 2 0 0 0 2 2h2.5a2 2 0 0 0 2-2v-2.75'/><path d='M12 9.25V12l1.75 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
