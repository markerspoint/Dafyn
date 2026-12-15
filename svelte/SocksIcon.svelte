<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.62 4.71Q6.62 3.5 7.83 3.5L12.17 3.5Q13.38 3.5 13.38 4.71L13.38 10.74Q13.38 12.19 14.56 13.02L15.83 13.91Q18.2 15.57 16.96 18.18L16.48 19.16Q15.55 21.12 13.58 20.21L9.91 18.53Q6.62 17.02 6.62 13.4z'/><path d='M6.62 7.12h6.76'/><path d='M13.86 15.81l-1.69 3.38'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.62 4.71Q6.62 3.5 7.83 3.5L12.17 3.5Q13.38 3.5 13.38 4.71L13.38 10.74Q13.38 12.19 14.56 13.02L15.83 13.91Q18.2 15.57 16.96 18.18L16.48 19.16Q15.55 21.12 13.58 20.21L9.91 18.53Q6.62 17.02 6.62 13.4z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.65 7.12h8.69' stroke-width='1.5'/><path d='M13.86 15.81l-1.69 3.38' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.62 4.71Q6.62 3.5 7.83 3.5L12.17 3.5Q13.38 3.5 13.38 4.71L13.38 10.74Q13.38 12.19 14.56 13.02L15.83 13.91Q18.2 15.57 16.96 18.18L16.48 19.16Q15.55 21.12 13.58 20.21L9.91 18.53Q6.62 17.02 6.62 13.4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.62 4.71Q6.62 3.5 7.83 3.5L12.17 3.5Q13.38 3.5 13.38 4.71L13.38 10.74Q13.38 12.19 14.56 13.02L15.83 13.91Q18.2 15.57 16.96 18.18L16.48 19.16Q15.55 21.12 13.58 20.21L9.91 18.53Q6.62 17.02 6.62 13.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.62 4.71Q6.62 3.5 7.83 3.5L12.17 3.5Q13.38 3.5 13.38 4.71L13.38 10.74Q13.38 12.19 14.56 13.02L15.83 13.91Q18.2 15.57 16.96 18.18L16.48 19.16Q15.55 21.12 13.58 20.21L9.91 18.53Q6.62 17.02 6.62 13.4z'/><path d='M6.62 7.12h6.76'/><path d='M13.86 15.81l-1.69 3.38'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
