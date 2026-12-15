<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.44 5.33a1.92 1.92 0 0 1 3.85 0v8.71L14.36 17.25 12.44 14.04z' transform='rotate(45 14.36 11.29)'/><path d='M3.5 5.33h6.87M3.5 9.69h3.67'/><path d='M3.5 18.85h5.96'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12.44 5.33a1.92 1.92 0 0 1 3.85 0v8.71L14.36 17.25 12.44 14.04z' transform='rotate(45 14.36 11.29)'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.44 7.39h3.85' transform='rotate(45 14.36 11.29)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.44 5.33a1.92 1.92 0 0 1 3.85 0v8.71L14.36 17.25 12.44 14.04z' transform='rotate(45 14.36 11.29)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.33h6.87M3.5 9.69h3.67'/><path d='M3.5 18.85h5.96'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.44 5.33a1.92 1.92 0 0 1 3.85 0v8.71L14.36 17.25 12.44 14.04z' transform='rotate(45 14.36 11.29)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.44 5.33a1.92 1.92 0 0 1 3.85 0v8.71L14.36 17.25 12.44 14.04z' transform='rotate(45 14.36 11.29)'/><path d='M3.5 5.33h6.87M3.5 9.69h3.67'/><path d='M3.5 18.85h5.96'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
