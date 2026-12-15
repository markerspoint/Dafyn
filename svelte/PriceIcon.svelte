<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 5.24v5.22c0 0.61 0.23 1.21 0.7 1.63l7.82 7.82a1.86 1.86 0 0 0 2.61 0l5.22 -5.22a1.86 1.86 0 0 0 0 -2.61l-7.82 -7.82a2.33 2.33 0 0 0 -1.63 -0.7H4.78A1.16 1.16 0 0 0 3.62 5.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='7.81' cy='8.27' r='1.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.62 5.24v5.22c0 0.61 0.23 1.21 0.7 1.63l7.82 7.82a1.86 1.86 0 0 0 2.61 0l5.22 -5.22a1.86 1.86 0 0 0 0 -2.61l-7.82 -7.82a2.33 2.33 0 0 0 -1.63 -0.7H4.78A1.16 1.16 0 0 0 3.62 5.24z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.81' cy='8.27' r='1.4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 5.24v5.22c0 0.61 0.23 1.21 0.7 1.63l7.82 7.82a1.86 1.86 0 0 0 2.61 0l5.22 -5.22a1.86 1.86 0 0 0 0 -2.61l-7.82 -7.82a2.33 2.33 0 0 0 -1.63 -0.7H4.78A1.16 1.16 0 0 0 3.62 5.24z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.62 5.24v5.22c0 0.61 0.23 1.21 0.7 1.63l7.82 7.82a1.86 1.86 0 0 0 2.61 0l5.22 -5.22a1.86 1.86 0 0 0 0 -2.61l-7.82 -7.82a2.33 2.33 0 0 0 -1.63 -0.7H4.78A1.16 1.16 0 0 0 3.62 5.24z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.62 5.24v5.22c0 0.61 0.23 1.21 0.7 1.63l7.82 7.82a1.86 1.86 0 0 0 2.61 0l5.22 -5.22a1.86 1.86 0 0 0 0 -2.61l-7.82 -7.82a2.33 2.33 0 0 0 -1.63 -0.7H4.78A1.16 1.16 0 0 0 3.62 5.24z'/><circle cx='7.81' cy='8.27' r='1.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
