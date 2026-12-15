<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/><path d='M4.67 4.55l14.9 14.9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.67 4.55l14.9 14.9' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.67 4.55l14.9 14.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='6.18' width='11.64' height='11.64' rx='3.49'/><path d='M16.12 9.82L19.53 7.89Q20.5 7.34 20.5 8.46L20.5 15.54Q20.5 16.66 19.53 16.11L16.12 14.18Q15.15 13.63 15.15 12.51L15.15 11.49Q15.15 10.37 16.12 9.82z'/><path d='M4.67 4.55l14.9 14.9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
