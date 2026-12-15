<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.36' y='16.01' width='15.29' height='4.5' rx='1.8'/><rect x='6.6' y='11.74' width='10.79' height='4.27' rx='1.57'/><rect x='8.85' y='7.69' width='6.3' height='4.05' rx='1.35'/><path d='M12 7C10.7 6.19 10.11 5.43 10.11 4.62A0.97 0.97 0 0 1 12 4.19A0.97 0.97 0 0 1 13.89 4.62C13.89 5.43 13.3 6.19 12 7z' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.15 16.01h11.69M8.4 11.74h7.19' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.36' y='16.01' width='15.29' height='4.5' rx='1.8'/><rect x='6.6' y='11.74' width='10.79' height='4.27' rx='1.57'/><rect x='8.85' y='7.69' width='6.3' height='4.05' rx='1.35'/><path d='M12 7C10.7 6.19 10.11 5.43 10.11 4.62A0.97 0.97 0 0 1 12 4.19A0.97 0.97 0 0 1 13.89 4.62C13.89 5.43 13.3 6.19 12 7z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.36' y='16.01' width='15.29' height='4.5' rx='1.8'/><rect x='6.6' y='11.74' width='10.79' height='4.27' rx='1.57'/><rect x='8.85' y='7.69' width='6.3' height='4.05' rx='1.35'/><path d='M12 7C10.7 6.19 10.11 5.43 10.11 4.62A0.97 0.97 0 0 1 12 4.19A0.97 0.97 0 0 1 13.89 4.62C13.89 5.43 13.3 6.19 12 7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.36' y='16.01' width='15.29' height='4.5' rx='1.8'/><rect x='6.6' y='11.74' width='10.79' height='4.27' rx='1.57'/><rect x='8.85' y='7.69' width='6.3' height='4.05' rx='1.35'/><path d='M12 7C10.7 6.19 10.11 5.43 10.11 4.62A0.97 0.97 0 0 1 12 4.19A0.97 0.97 0 0 1 13.89 4.62C13.89 5.43 13.3 6.19 12 7z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
