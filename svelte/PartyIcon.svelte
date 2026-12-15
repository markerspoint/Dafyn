<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25L18.4 18.8Q19 20 17.65 20H6.35Q5 20 5.6 18.8z'/><circle cx='12' cy='4.25' r='1.75'/><path d='M9.75 11.5h4.5M7.5 15.75h9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 11.5h3M8.5 15.75h7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25L18.4 18.8Q19 20 17.65 20H6.35Q5 20 5.6 18.8z'/><circle cx='12' cy='4.25' r='1.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.25L18.4 18.8Q19 20 17.65 20H6.35Q5 20 5.6 18.8z'/><circle cx='12' cy='4.25' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25L18.4 18.8Q19 20 17.65 20H6.35Q5 20 5.6 18.8z'/><circle cx='12' cy='4.25' r='1.75'/><path d='M9.75 11.5h4.5M7.5 15.75h9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
