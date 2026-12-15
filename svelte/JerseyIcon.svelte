<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.63 3.57 4.39 5.4a1.44 1.44 0 0 0 -0.87 1.59l0.63 3.42a0.96 0.96 0 0 0 1.11 0.77L7.18 10.89v8.09A1.44 1.44 0 0 0 8.63 20.43h6.74a1.44 1.44 0 0 0 1.44 -1.44v-8.09l1.93 0.29a0.96 0.96 0 0 0 1.11 -0.77l0.63 -3.42a1.44 1.44 0 0 0 -0.87 -1.59L15.37 3.57c-0.48 1.4 -1.83 2.41 -3.37 2.41S9.11 4.97 8.63 3.57z'/><path d='M10.31 10.56h3.37l-2.17 5.54'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.31 10.56h3.37l-2.17 5.54' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.63 3.57 4.39 5.4a1.44 1.44 0 0 0 -0.87 1.59l0.63 3.42a0.96 0.96 0 0 0 1.11 0.77L7.18 10.89v8.09A1.44 1.44 0 0 0 8.63 20.43h6.74a1.44 1.44 0 0 0 1.44 -1.44v-8.09l1.93 0.29a0.96 0.96 0 0 0 1.11 -0.77l0.63 -3.42a1.44 1.44 0 0 0 -0.87 -1.59L15.37 3.57c-0.48 1.4 -1.83 2.41 -3.37 2.41S9.11 4.97 8.63 3.57z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.63 3.57 4.39 5.4a1.44 1.44 0 0 0 -0.87 1.59l0.63 3.42a0.96 0.96 0 0 0 1.11 0.77L7.18 10.89v8.09A1.44 1.44 0 0 0 8.63 20.43h6.74a1.44 1.44 0 0 0 1.44 -1.44v-8.09l1.93 0.29a0.96 0.96 0 0 0 1.11 -0.77l0.63 -3.42a1.44 1.44 0 0 0 -0.87 -1.59L15.37 3.57c-0.48 1.4 -1.83 2.41 -3.37 2.41S9.11 4.97 8.63 3.57z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.63 3.57 4.39 5.4a1.44 1.44 0 0 0 -0.87 1.59l0.63 3.42a0.96 0.96 0 0 0 1.11 0.77L7.18 10.89v8.09A1.44 1.44 0 0 0 8.63 20.43h6.74a1.44 1.44 0 0 0 1.44 -1.44v-8.09l1.93 0.29a0.96 0.96 0 0 0 1.11 -0.77l0.63 -3.42a1.44 1.44 0 0 0 -0.87 -1.59L15.37 3.57c-0.48 1.4 -1.83 2.41 -3.37 2.41S9.11 4.97 8.63 3.57z'/><path d='M10.31 10.56h3.37l-2.17 5.54'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
