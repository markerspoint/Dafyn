<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 7.35l0.89 9.96a2.66 2.66 0 0 0 2.66 2.44h4.43a2.66 2.66 0 0 0 2.66 -2.44l0.89 -9.96'/><path d='M4.47 7.35h15.06M9.34 7.35v-1.33A1.77 1.77 0 0 1 11.11 4.25h1.77a1.77 1.77 0 0 1 1.77 1.77v1.33'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.23 11.11v4.65M13.77 11.11v4.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.24 7.35l0.89 9.96a2.66 2.66 0 0 0 2.66 2.44h4.43a2.66 2.66 0 0 0 2.66 -2.44l0.89 -9.96z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.23 11.11v4.65M13.77 11.11v4.65'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 7.35l0.89 9.96a2.66 2.66 0 0 0 2.66 2.44h4.43a2.66 2.66 0 0 0 2.66 -2.44l0.89 -9.96z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.47 7.35h15.06M9.34 7.35v-1.33A1.77 1.77 0 0 1 11.11 4.25h1.77a1.77 1.77 0 0 1 1.77 1.77v1.33'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.24 7.35l0.89 9.96a2.66 2.66 0 0 0 2.66 2.44h4.43a2.66 2.66 0 0 0 2.66 -2.44l0.89 -9.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 7.35l0.89 9.96a2.66 2.66 0 0 0 2.66 2.44h4.43a2.66 2.66 0 0 0 2.66 -2.44l0.89 -9.96'/><path d='M4.47 7.35h15.06M9.34 7.35v-1.33A1.77 1.77 0 0 1 11.11 4.25h1.77a1.77 1.77 0 0 1 1.77 1.77v1.33'/><path d='M10.23 11.11v4.65M13.77 11.11v4.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
