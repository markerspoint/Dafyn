<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12.5 L7.25 17 L16.25 7.5'/><path d='M12.25 16 L13.25 17 L21.25 8.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.47 16.78 L13.29 18.59 L22.06 8.99 L20.44 7.51 L13.21 15.41 L13.03 15.22z' stroke-width='4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M1.97 13.28 L7.27 18.58 L17.05 8.26 L15.45 6.74 L7.23 15.42 L3.53 11.72z'/><path d='M11.47 16.78 L13.29 18.59 L22.06 8.99 L20.44 7.51 L13.21 15.41 L13.03 15.22z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.47 16.78 L13.29 18.59 L22.06 8.99 L20.44 7.51 L13.21 15.41 L13.03 15.22z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M1.97 13.28 L7.27 18.58 L17.05 8.26 L15.45 6.74 L7.23 15.42 L3.53 11.72z'/><path d='M11.47 16.78 L13.29 18.59 L22.06 8.99 L20.44 7.51 L13.21 15.41 L13.03 15.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12.5 L7.25 17 L16.25 7.5'/><path d='M12.25 16 L13.25 17 L21.25 8.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
