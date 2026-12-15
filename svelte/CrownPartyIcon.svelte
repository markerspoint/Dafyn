<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 9L8 12.75 12 7l4 5.75L20.25 9l-1.5 9.75a1.5 1.5 0 0 1-1.5 1.25H6.75a1.5 1.5 0 0 1-1.5-1.25z'/><circle cx='3.75' cy='6' r='1' fill='currentColor'/><circle cx='12' cy='4' r='1' fill='currentColor'/><circle cx='20.25' cy='6' r='1' fill='currentColor'/><path d='M6 16.5h12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 16.5h11' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 9L8 12.75 12 7l4 5.75L20.25 9l-1.5 9.75a1.5 1.5 0 0 1-1.5 1.25H6.75a1.5 1.5 0 0 1-1.5-1.25z'/><circle cx='3.75' cy='6' r='1.25'/><circle cx='12' cy='4' r='1.25'/><circle cx='20.25' cy='6' r='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 9L8 12.75 12 7l4 5.75L20.25 9l-1.5 9.75a1.5 1.5 0 0 1-1.5 1.25H6.75a1.5 1.5 0 0 1-1.5-1.25z'/><circle cx='3.75' cy='6' r='1.25'/><circle cx='12' cy='4' r='1.25'/><circle cx='20.25' cy='6' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 9L8 12.75 12 7l4 5.75L20.25 9l-1.5 9.75a1.5 1.5 0 0 1-1.5 1.25H6.75a1.5 1.5 0 0 1-1.5-1.25z'/><circle cx='3.75' cy='6' r='1' fill='currentColor'/><circle cx='12' cy='4' r='1' fill='currentColor'/><circle cx='20.25' cy='6' r='1' fill='currentColor'/><path d='M6 16.5h12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
