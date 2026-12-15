<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 6.81h1.18l1.13 -1.75A1.42 1.42 0 0 1 10.77 4.44h2.46a1.42 1.42 0 0 1 1.18 0.61l1.13 1.75H16.72a3.78 3.78 0 0 1 3.78 3.78V15.78a3.78 3.78 0 0 1 -3.78 3.78H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.19a3.78 3.78 0 0 1 3.78 -3.78z'/><circle cx='12' cy='12.94' r='3.31'/><path d='M4.44 4.44l15.11 15.11'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12.94' r='3.31' fill='black'/><path d='M4.44 4.44l15.11 15.11' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 6.81h1.18l1.13 -1.75A1.42 1.42 0 0 1 10.77 4.44h2.46a1.42 1.42 0 0 1 1.18 0.61l1.13 1.75H16.72a3.78 3.78 0 0 1 3.78 3.78V15.78a3.78 3.78 0 0 1 -3.78 3.78H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.19a3.78 3.78 0 0 1 3.78 -3.78z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.44 4.44l15.11 15.11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.28 6.81h1.18l1.13 -1.75A1.42 1.42 0 0 1 10.77 4.44h2.46a1.42 1.42 0 0 1 1.18 0.61l1.13 1.75H16.72a3.78 3.78 0 0 1 3.78 3.78V15.78a3.78 3.78 0 0 1 -3.78 3.78H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.19a3.78 3.78 0 0 1 3.78 -3.78z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.28 6.81h1.18l1.13 -1.75A1.42 1.42 0 0 1 10.77 4.44h2.46a1.42 1.42 0 0 1 1.18 0.61l1.13 1.75H16.72a3.78 3.78 0 0 1 3.78 3.78V15.78a3.78 3.78 0 0 1 -3.78 3.78H7.28a3.78 3.78 0 0 1 -3.78 -3.78v-5.19a3.78 3.78 0 0 1 3.78 -3.78z'/><circle cx='12' cy='12.94' r='3.31'/><path d='M4.44 4.44l15.11 15.11'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
