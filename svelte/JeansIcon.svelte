<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L8.11 3.5Q6.66 3.5 6.49 4.95L4.82 19.54Q4.71 20.5 5.69 20.5L9.09 20.5Q10.06 20.5 10.23 19.55L11.91 10.53Q12 10.06 12.09 10.53L13.77 19.55Q13.94 20.5 14.91 20.5L18.31 20.5Q19.29 20.5 19.18 19.54L17.51 4.95Q17.34 3.5 15.89 3.5z'/><path d='M6.41 6.9h11.17M9.81 6.9c0 1.94 -1.21 3.16 -3.4 3.4M14.19 6.9c0 1.94 1.21 3.16 3.4 3.4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.69 6.9h12.63' stroke-width='1.5'/><path d='M9.81 6.9c0 1.94 -1.21 3.16 -3.4 3.4M14.19 6.9c0 1.94 1.21 3.16 3.4 3.4' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L8.11 3.5Q6.66 3.5 6.49 4.95L4.82 19.54Q4.71 20.5 5.69 20.5L9.09 20.5Q10.06 20.5 10.23 19.55L11.91 10.53Q12 10.06 12.09 10.53L13.77 19.55Q13.94 20.5 14.91 20.5L18.31 20.5Q19.29 20.5 19.18 19.54L17.51 4.95Q17.34 3.5 15.89 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5L8.11 3.5Q6.66 3.5 6.49 4.95L4.82 19.54Q4.71 20.5 5.69 20.5L9.09 20.5Q10.06 20.5 10.23 19.55L11.91 10.53Q12 10.06 12.09 10.53L13.77 19.55Q13.94 20.5 14.91 20.5L18.31 20.5Q19.29 20.5 19.18 19.54L17.51 4.95Q17.34 3.5 15.89 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L8.11 3.5Q6.66 3.5 6.49 4.95L4.82 19.54Q4.71 20.5 5.69 20.5L9.09 20.5Q10.06 20.5 10.23 19.55L11.91 10.53Q12 10.06 12.09 10.53L13.77 19.55Q13.94 20.5 14.91 20.5L18.31 20.5Q19.29 20.5 19.18 19.54L17.51 4.95Q17.34 3.5 15.89 3.5z'/><path d='M6.41 6.9h11.17M9.81 6.9c0 1.94 -1.21 3.16 -3.4 3.4M14.19 6.9c0 1.94 1.21 3.16 3.4 3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
