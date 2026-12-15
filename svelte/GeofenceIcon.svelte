<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M12 16.82C11.67 16.82 11.37 16.66 11.18 16.38C9.47 14.02 8.15 12.21 8.15 10.5A3.85 3.85 0 0 1 15.85 10.5C15.85 12.21 14.53 14.02 12.82 16.38C12.63 16.66 12.33 16.82 12 16.82z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.82C11.67 16.82 11.37 16.66 11.18 16.38C9.47 14.02 8.15 12.21 8.15 10.5A3.85 3.85 0 0 1 15.85 10.5C15.85 12.21 14.53 14.02 12.82 16.38C12.63 16.66 12.33 16.82 12 16.82z' fill='black' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.82C11.67 16.82 11.37 16.66 11.18 16.38C9.47 14.02 8.15 12.21 8.15 10.5A3.85 3.85 0 0 1 15.85 10.5C15.85 12.21 14.53 14.02 12.82 16.38C12.63 16.66 12.33 16.82 12 16.82z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='17' height='17' rx='5.5'/><path d='M12 16.82C11.67 16.82 11.37 16.66 11.18 16.38C9.47 14.02 8.15 12.21 8.15 10.5A3.85 3.85 0 0 1 15.85 10.5C15.85 12.21 14.53 14.02 12.82 16.38C12.63 16.66 12.33 16.82 12 16.82z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
