<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 3.5c0 4.25 9.44 4.25 9.44 8.5s-9.44 4.25 -9.44 8.5M16.72 3.5c0 4.25 -9.44 4.25 -9.44 8.5s9.44 4.25 9.44 8.5'/><path d='M7.75 12h8.5M8.46 5.15h7.08M8.46 18.85h7.08'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 7.75C14.36 8.82 16.72 9.88 16.72 12S14.36 15.19 12 16.25C9.64 15.19 7.28 14.12 7.28 12S9.64 8.82 12 7.75z'/><path d='M7.28 3.5C7.28 5.62 9.64 6.69 12 7.75C14.36 6.69 16.72 5.62 16.72 3.5z'/><path d='M7.28 20.5C7.28 18.38 9.64 17.32 12 16.25C14.36 17.32 16.72 18.38 16.72 20.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.4 12h5.19M10.11 5.15h3.78M10.11 18.85h3.78' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.75C14.36 8.82 16.72 9.88 16.72 12S14.36 15.19 12 16.25C9.64 15.19 7.28 14.12 7.28 12S9.64 8.82 12 7.75z'/><path d='M7.28 3.5C7.28 5.62 9.64 6.69 12 7.75C14.36 6.69 16.72 5.62 16.72 3.5z'/><path d='M7.28 20.5C7.28 18.38 9.64 17.32 12 16.25C14.36 17.32 16.72 18.38 16.72 20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7.75C14.36 8.82 16.72 9.88 16.72 12S14.36 15.19 12 16.25C9.64 15.19 7.28 14.12 7.28 12S9.64 8.82 12 7.75z'/><path d='M7.28 3.5C7.28 5.62 9.64 6.69 12 7.75C14.36 6.69 16.72 5.62 16.72 3.5z'/><path d='M7.28 20.5C7.28 18.38 9.64 17.32 12 16.25C14.36 17.32 16.72 18.38 16.72 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 3.5c0 4.25 9.44 4.25 9.44 8.5s-9.44 4.25 -9.44 8.5M16.72 3.5c0 4.25 -9.44 4.25 -9.44 8.5s9.44 4.25 9.44 8.5'/><path d='M7.75 12h8.5M8.46 5.15h7.08M8.46 18.85h7.08'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
