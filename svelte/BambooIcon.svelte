<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.5' width='4.5' height='19' rx='2.25'/><rect x='12.25' y='5' width='4.5' height='16.5' rx='2.25'/><path d='M16.75 11.25c.25-3 2-4.75 4.75-5 0 2.75-1.75 4.75-4.75 5z'/><path d='M5 8.75h4.5M5 15h4.5M12.25 11.5h4.5M12.25 16.75h4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.75h4.5M5 15h4.5M12.25 11.5h4.5M12.25 16.75h4.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.5' width='4.5' height='19' rx='2.25'/><rect x='12.25' y='5' width='4.5' height='16.5' rx='2.25'/><path d='M16.75 11.25c.25-3 2-4.75 4.75-5 0 2.75-1.75 4.75-4.75 5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='2.5' width='4.5' height='19' rx='2.25'/><rect x='12.25' y='5' width='4.5' height='16.5' rx='2.25'/><path d='M16.75 11.25c.25-3 2-4.75 4.75-5 0 2.75-1.75 4.75-4.75 5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='2.5' width='4.5' height='19' rx='2.25'/><rect x='12.25' y='5' width='4.5' height='16.5' rx='2.25'/><path d='M16.75 11.25c.25-3 2-4.75 4.75-5 0 2.75-1.75 4.75-4.75 5z'/><path d='M5 8.75h4.5M5 15h4.5M12.25 11.5h4.5M12.25 16.75h4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
