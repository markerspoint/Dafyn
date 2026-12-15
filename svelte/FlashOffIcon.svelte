<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 3.44L5.5 12.56Q4.75 13.5 5.95 13.5L10.65 13.5Q11.25 13.5 11.18 14.1L10.4 20.31Q10.25 21.5 11.01 20.57L18.49 11.43Q19.25 10.5 18.05 10.5L13.35 10.5Q12.75 10.5 12.81 9.9L13.39 3.69Q13.5 2.5 12.75 3.44z'/><path d='M4 4l16 16'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4l16 16' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 3.44L5.5 12.56Q4.75 13.5 5.95 13.5L10.65 13.5Q11.25 13.5 11.18 14.1L10.4 20.31Q10.25 21.5 11.01 20.57L18.49 11.43Q19.25 10.5 18.05 10.5L13.35 10.5Q12.75 10.5 12.81 9.9L13.39 3.69Q13.5 2.5 12.75 3.44z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4l16 16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.75 3.44L5.5 12.56Q4.75 13.5 5.95 13.5L10.65 13.5Q11.25 13.5 11.18 14.1L10.4 20.31Q10.25 21.5 11.01 20.57L18.49 11.43Q19.25 10.5 18.05 10.5L13.35 10.5Q12.75 10.5 12.81 9.9L13.39 3.69Q13.5 2.5 12.75 3.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 3.44L5.5 12.56Q4.75 13.5 5.95 13.5L10.65 13.5Q11.25 13.5 11.18 14.1L10.4 20.31Q10.25 21.5 11.01 20.57L18.49 11.43Q19.25 10.5 18.05 10.5L13.35 10.5Q12.75 10.5 12.81 9.9L13.39 3.69Q13.5 2.5 12.75 3.44z'/><path d='M4 4l16 16'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
