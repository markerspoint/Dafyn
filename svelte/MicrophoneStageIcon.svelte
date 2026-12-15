<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='3.75'/><path d='M9.5 10.5h5l-1 4.25a.75.75 0 0 1-.75.5h-1.5a.75.75 0 0 1-.75-.5z'/><path d='M8.5 6.5h7M12 15.25v5.25M8.5 20.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6.5h8' stroke-width='1.6'/><path d='M8.5 10.25h7' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='3.75'/><path d='M9.5 10.5h5l-1 4.25a.75.75 0 0 1-.75.5h-1.5a.75.75 0 0 1-.75-.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.25v5.25M8.5 20.5h7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.5' r='3.75'/><path d='M9.5 10.5h5l-1 4.25a.75.75 0 0 1-.75.5h-1.5a.75.75 0 0 1-.75-.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.5' r='3.75'/><path d='M9.5 10.5h5l-1 4.25a.75.75 0 0 1-.75.5h-1.5a.75.75 0 0 1-.75-.5z'/><path d='M8.5 6.5h7M12 15.25v5.25M8.5 20.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
