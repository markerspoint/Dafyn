<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6c4.4 0 7.5 2.9 7.5 6.9 0 4.4-3.35 7.6-7.5 7.6s-7.5-3.2-7.5-7.6C4.5 8.9 7.6 6 12 6z'/><path d='M5.1 8.3a2.5 2.5 0 1 1 3.7-3.05M15.2 5.25a2.5 2.5 0 1 1 3.7 3.05'/><path d='M12 6.75v2M4.75 13h1.75M19.25 13H17.5'/><path d='M11.25 16h1.5'/><path d='M9.5 12.25v0.01M14.5 12.25v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.2 8.73A7.35 7.35 0 0 0 8.98 6.55' stroke-width='1.5'/><path d='M15.02 6.55A7.35 7.35 0 0 0 17.8 8.73' stroke-width='1.5'/><path d='M12 6.75v2M4.75 13h1.75M19.25 13H17.5'/><path d='M11.25 16h1.5'/><path d='M9.5 12.25v0.01M14.5 12.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6c4.4 0 7.5 2.9 7.5 6.9 0 4.4-3.35 7.6-7.5 7.6s-7.5-3.2-7.5-7.6C4.5 8.9 7.6 6 12 6z'/><circle cx='6.5' cy='6.25' r='2.5'/><circle cx='17.5' cy='6.25' r='2.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6c4.4 0 7.5 2.9 7.5 6.9 0 4.4-3.35 7.6-7.5 7.6s-7.5-3.2-7.5-7.6C4.5 8.9 7.6 6 12 6z'/><circle cx='6.5' cy='6.25' r='2.5'/><circle cx='17.5' cy='6.25' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6c4.4 0 7.5 2.9 7.5 6.9 0 4.4-3.35 7.6-7.5 7.6s-7.5-3.2-7.5-7.6C4.5 8.9 7.6 6 12 6z'/><path d='M5.1 8.3a2.5 2.5 0 1 1 3.7-3.05M15.2 5.25a2.5 2.5 0 1 1 3.7 3.05'/><path d='M12 6.75v2M4.75 13h1.75M19.25 13H17.5'/><path d='M11.25 16h1.5'/><path d='M9.5 12.25v0.01M14.5 12.25v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
