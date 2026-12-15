<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='6.5'/><path d='M8.5 15.25 7.5 21l4.5-2 4.5 2-1-5.75'/><path d='M12 12.5c-1.9-1.25-2.85-2.3-2.85-3.45 0-.9.7-1.55 1.5-1.55.6 0 1.05.3 1.35.8.3-.5.75-.8 1.35-.8.8 0 1.5.65 1.5 1.55 0 1.15-.95 2.2-2.85 3.45z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5c-1.9-1.25-2.85-2.3-2.85-3.45 0-.9.7-1.55 1.5-1.55.6 0 1.05.3 1.35.8.3-.5.75-.8 1.35-.8.8 0 1.5.65 1.5 1.55 0 1.15-.95 2.2-2.85 3.45z' fill='black' stroke-width='1.2'/><circle cx='12' cy='9.25' r='7.75' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='6.5'/><path d='M8.5 15.25 7.5 21l4.5-2 4.5 2-1-5.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.25' r='6.5'/><path d='M8.5 15.25 7.5 21l4.5-2 4.5 2-1-5.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.25' r='6.5'/><path d='M8.5 15.25 7.5 21l4.5-2 4.5 2-1-5.75'/><path d='M12 12.5c-1.9-1.25-2.85-2.3-2.85-3.45 0-.9.7-1.55 1.5-1.55.6 0 1.05.3 1.35.8.3-.5.75-.8 1.35-.8.8 0 1.5.65 1.5 1.55 0 1.15-.95 2.2-2.85 3.45z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
