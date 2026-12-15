<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.97c0 -4.25 3.78 -7.56 8.5 -7.56s8.5 3.31 8.5 7.56z'/><path d='M12 11.41c0 -3.31 2.12 -5.67 5.67 -5.67 0 3.31 -2.12 5.67 -5.67 5.67z'/><path d='M12 9.52c0 -2.6 -1.65 -4.49 -4.49 -4.49 0 2.6 1.65 4.49 4.49 4.49z'/><path d='M8.22 15.9h0.01M12 14.72h0.01M15.78 15.9h0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 15.9h0.01M12 14.72h0.01M15.78 15.9h0.01' stroke-width='2.4'/><path d='M10.11 11.65h3.78' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.97c0 -4.25 3.78 -7.56 8.5 -7.56s8.5 3.31 8.5 7.56z'/><path d='M12 11.41c0 -3.31 2.12 -5.67 5.67 -5.67 0 3.31 -2.12 5.67 -5.67 5.67z'/><path d='M12 9.52c0 -2.6 -1.65 -4.49 -4.49 -4.49 0 2.6 1.65 4.49 4.49 4.49z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18.97c0 -4.25 3.78 -7.56 8.5 -7.56s8.5 3.31 8.5 7.56z'/><path d='M12 11.41c0 -3.31 2.12 -5.67 5.67 -5.67 0 3.31 -2.12 5.67 -5.67 5.67z'/><path d='M12 9.52c0 -2.6 -1.65 -4.49 -4.49 -4.49 0 2.6 1.65 4.49 4.49 4.49z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.97c0 -4.25 3.78 -7.56 8.5 -7.56s8.5 3.31 8.5 7.56z'/><path d='M12 11.41c0 -3.31 2.12 -5.67 5.67 -5.67 0 3.31 -2.12 5.67 -5.67 5.67z'/><path d='M12 9.52c0 -2.6 -1.65 -4.49 -4.49 -4.49 0 2.6 1.65 4.49 4.49 4.49z'/><path d='M8.22 15.9h0.01M12 14.72h0.01M15.78 15.9h0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
