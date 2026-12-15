<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.5' y='2.5' width='3' height='2.5' rx='1'/><path d='M12 5L9.5 5.13Q7 5.25 7.73 7.64L8.05 8.7Q8.75 11 7.62 13.12L7.2 13.92Q6.5 15.25 8 15.25L12 15.25L16 15.25Q17.5 15.25 16.8 13.92L16.38 13.12Q15.25 11 15.95 8.7L16.27 7.64Q17 5.25 14.5 5.13z'/><path d='M12 15.25v5.5M8.75 20.75h6.5'/><path d='M8.75 11h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 5h7' stroke-width='1.5'/><path d='M8.25 11h7.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.5' y='2.5' width='3' height='2.5' rx='1'/><path d='M12 5L9.5 5.13Q7 5.25 7.73 7.64L8.05 8.7Q8.75 11 7.62 13.12L7.2 13.92Q6.5 15.25 8 15.25L12 15.25L16 15.25Q17.5 15.25 16.8 13.92L16.38 13.12Q15.25 11 15.95 8.7L16.27 7.64Q17 5.25 14.5 5.13z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.25v5.5M8.75 20.75h6.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.5' y='2.5' width='3' height='2.5' rx='1'/><path d='M12 5L9.5 5.13Q7 5.25 7.73 7.64L8.05 8.7Q8.75 11 7.62 13.12L7.2 13.92Q6.5 15.25 8 15.25L12 15.25L16 15.25Q17.5 15.25 16.8 13.92L16.38 13.12Q15.25 11 15.95 8.7L16.27 7.64Q17 5.25 14.5 5.13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.5' y='2.5' width='3' height='2.5' rx='1'/><path d='M12 5L9.5 5.13Q7 5.25 7.73 7.64L8.05 8.7Q8.75 11 7.62 13.12L7.2 13.92Q6.5 15.25 8 15.25L12 15.25L16 15.25Q17.5 15.25 16.8 13.92L16.38 13.12Q15.25 11 15.95 8.7L16.27 7.64Q17 5.25 14.5 5.13z'/><path d='M12 15.25v5.5M8.75 20.75h6.5'/><path d='M8.75 11h6.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
