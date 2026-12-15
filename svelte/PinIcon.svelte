<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.37 0 -0.74 -0.16 -1.02 -0.44C8.03 16.94 5.3 13.71 5.3 10.19a6.7 6.7 0 0 1 13.4 0c0 3.51 -2.73 6.74 -5.68 9.86-0.28 0.29 -0.65 0.44 -1.02 0.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='10.1' r='2.31'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5c-0.37 0 -0.74 -0.16 -1.02 -0.44C8.03 16.94 5.3 13.71 5.3 10.19a6.7 6.7 0 0 1 13.4 0c0 3.51 -2.73 6.74 -5.68 9.86-0.28 0.29 -0.65 0.44 -1.02 0.44z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.1' r='2.31' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.37 0 -0.74 -0.16 -1.02 -0.44C8.03 16.94 5.3 13.71 5.3 10.19a6.7 6.7 0 0 1 13.4 0c0 3.51 -2.73 6.74 -5.68 9.86-0.28 0.29 -0.65 0.44 -1.02 0.44z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5c-0.37 0 -0.74 -0.16 -1.02 -0.44C8.03 16.94 5.3 13.71 5.3 10.19a6.7 6.7 0 0 1 13.4 0c0 3.51 -2.73 6.74 -5.68 9.86-0.28 0.29 -0.65 0.44 -1.02 0.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.37 0 -0.74 -0.16 -1.02 -0.44C8.03 16.94 5.3 13.71 5.3 10.19a6.7 6.7 0 0 1 13.4 0c0 3.51 -2.73 6.74 -5.68 9.86-0.28 0.29 -0.65 0.44 -1.02 0.44z'/><circle cx='12' cy='10.1' r='2.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
