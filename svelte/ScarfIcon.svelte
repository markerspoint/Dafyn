<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='7' rx='3.5'/><path d='M8 6.25h8'/><path d='M6.25 9.75 6 21h4.25l.25-11.25'/><path d='M12 9.75l1.5 10.5 4.25-.75-1.5-9.75'/><path d='M6 17.5h4.25M13 17l4.25-.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 6.25h8'/><path d='M5 9.75h12' stroke-width='1.5'/><path d='M11.25 10v11' stroke-width='1.5'/><path d='M5.5 17.5h5M12.75 17l5-.6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='7' rx='3.5'/><path d='M6.25 9.75L10.5 9.75L10.27 20Q10.25 21 9.25 21L7 21Q6 21 6.02 20z'/><path d='M12 9.75L16.25 9.75L17.6 18.51Q17.75 19.5 16.77 19.67L14.48 20.08Q13.5 20.25 13.36 19.26z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4' y='2.75' width='16' height='7' rx='3.5'/><path d='M6.25 9.75L10.5 9.75L10.27 20Q10.25 21 9.25 21L7 21Q6 21 6.02 20z'/><path d='M12 9.75L16.25 9.75L17.6 18.51Q17.75 19.5 16.77 19.67L14.48 20.08Q13.5 20.25 13.36 19.26z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='16' height='7' rx='3.5'/><path d='M8 6.25h8'/><path d='M6.25 9.75 6 21h4.25l.25-11.25'/><path d='M12 9.75l1.5 10.5 4.25-.75-1.5-9.75'/><path d='M6 17.5h4.25M13 17l4.25-.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
