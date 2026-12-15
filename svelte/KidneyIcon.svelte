<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.17 3.5c-3.78 0 -6.14 3.78 -6.14 8.5s2.36 8.5 6.14 8.5c2.83 0 4.25 -1.89 4.25 -4.25 0 -1.42 -1.18 -2.36 -1.18 -4.25s1.18 -2.83 1.18 -4.25C15.42 5.39 14.01 3.5 11.17 3.5z'/><path d='M14.71 12h1.89a2.36 2.36 0 0 1 2.36 2.36v5.67'/><path d='M9.28 9.17c-0.94 1.65 -0.94 4.01 0 5.67'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 9.17c-0.94 1.65 -0.94 4.01 0 5.67' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.17 3.5c-3.78 0 -6.14 3.78 -6.14 8.5s2.36 8.5 6.14 8.5c2.83 0 4.25 -1.89 4.25 -4.25 0 -1.42 -1.18 -2.36 -1.18 -4.25s1.18 -2.83 1.18 -4.25C15.42 5.39 14.01 3.5 11.17 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.71 12h1.89a2.36 2.36 0 0 1 2.36 2.36v5.67'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.17 3.5c-3.78 0 -6.14 3.78 -6.14 8.5s2.36 8.5 6.14 8.5c2.83 0 4.25 -1.89 4.25 -4.25 0 -1.42 -1.18 -2.36 -1.18 -4.25s1.18 -2.83 1.18 -4.25C15.42 5.39 14.01 3.5 11.17 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.17 3.5c-3.78 0 -6.14 3.78 -6.14 8.5s2.36 8.5 6.14 8.5c2.83 0 4.25 -1.89 4.25 -4.25 0 -1.42 -1.18 -2.36 -1.18 -4.25s1.18 -2.83 1.18 -4.25C15.42 5.39 14.01 3.5 11.17 3.5z'/><path d='M14.71 12h1.89a2.36 2.36 0 0 1 2.36 2.36v5.67'/><path d='M9.28 9.17c-0.94 1.65 -0.94 4.01 0 5.67'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
