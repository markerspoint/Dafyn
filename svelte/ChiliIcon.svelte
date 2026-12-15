<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.73 8.22c1.41 0.94 1.88 2.36 1.41 4.24C17.97 17.17 12.55 20.94 5.01 20.46c-0.71 -0.05 -0.85 -0.94 -0.24 -1.27C9.72 16.7 12.08 13.63 13.02 9.86c0.47 -1.88 2.83 -2.69 4.71 -1.65z'/><path d='M17.03 7.98c0 -1.88 0.71 -3.3 2.59 -4.48'/><path d='M15.38 11.75c-0.47 2.12 -1.65 3.77 -3.06 4.95'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.38 11.75c-0.47 2.12 -1.65 3.77 -3.06 4.95' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.73 8.22c1.41 0.94 1.88 2.36 1.41 4.24C17.97 17.17 12.55 20.94 5.01 20.46c-0.71 -0.05 -0.85 -0.94 -0.24 -1.27C9.72 16.7 12.08 13.63 13.02 9.86c0.47 -1.88 2.83 -2.69 4.71 -1.65z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.03 7.98c0 -1.88 0.71 -3.3 2.59 -4.48'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M17.73 8.22c1.41 0.94 1.88 2.36 1.41 4.24C17.97 17.17 12.55 20.94 5.01 20.46c-0.71 -0.05 -0.85 -0.94 -0.24 -1.27C9.72 16.7 12.08 13.63 13.02 9.86c0.47 -1.88 2.83 -2.69 4.71 -1.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.73 8.22c1.41 0.94 1.88 2.36 1.41 4.24C17.97 17.17 12.55 20.94 5.01 20.46c-0.71 -0.05 -0.85 -0.94 -0.24 -1.27C9.72 16.7 12.08 13.63 13.02 9.86c0.47 -1.88 2.83 -2.69 4.71 -1.65z'/><path d='M17.03 7.98c0 -1.88 0.71 -3.3 2.59 -4.48'/><path d='M15.38 11.75c-0.47 2.12 -1.65 3.77 -3.06 4.95'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
