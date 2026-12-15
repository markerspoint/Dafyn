<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5 8.4 11.3a1.5 1.5 0 0 1 1.3-.8h4.6a1.5 1.5 0 0 1 1.3.8L21 20.5z'/><path d='M8.25 7.75h7.5a1.75 1.75 0 0 0 .25-3.5 2.75 2.75 0 0 0-5-.75 2.25 2.25 0 0 0-2.75 4.25z'/><path d='M12 11v3.5'/><ellipse cx='12' cy='17.25' rx='2.5' ry='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10v4.5' stroke-width='1.6'/><ellipse cx='12' cy='17.25' rx='2.5' ry='1.25' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5 8.4 11.3a1.5 1.5 0 0 1 1.3-.8h4.6a1.5 1.5 0 0 1 1.3.8L21 20.5z'/><path d='M8.25 7.75h7.5a1.75 1.75 0 0 0 .25-3.5 2.75 2.75 0 0 0-5-.75 2.25 2.25 0 0 0-2.75 4.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 20.5 8.4 11.3a1.5 1.5 0 0 1 1.3-.8h4.6a1.5 1.5 0 0 1 1.3.8L21 20.5z'/><path d='M8.25 7.75h7.5a1.75 1.75 0 0 0 .25-3.5 2.75 2.75 0 0 0-5-.75 2.25 2.25 0 0 0-2.75 4.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5 8.4 11.3a1.5 1.5 0 0 1 1.3-.8h4.6a1.5 1.5 0 0 1 1.3.8L21 20.5z'/><path d='M8.25 7.75h7.5a1.75 1.75 0 0 0 .25-3.5 2.75 2.75 0 0 0-5-.75 2.25 2.25 0 0 0-2.75 4.25z'/><path d='M12 11v3.5'/><ellipse cx='12' cy='17.25' rx='2.5' ry='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
