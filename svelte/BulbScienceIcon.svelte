<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.55 16.49v-0.54c0 -0.89 -0.54 -1.61 -1.25 -2.19a5.8 5.8 0 1 1 7.41 0c-0.71 0.58 -1.25 1.29 -1.25 2.19v0.54z'/><rect x='9.55' y='18.27' width='4.91' height='2.23' rx='1.12'/><path d='M10.44 16.49v-3.57l1.56 1.34 1.56 -1.34v3.57'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.55 16.49v-0.54c0 -0.89 -0.54 -1.61 -1.25 -2.19a5.8 5.8 0 1 1 7.41 0c-0.71 0.58 -1.25 1.29 -1.25 2.19v0.54z'/><rect x='9.55' y='18.27' width='4.91' height='2.23' rx='1.12'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.44 16.49v-3.57l1.56 1.34 1.56 -1.34v3.57' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.55 16.49v-0.54c0 -0.89 -0.54 -1.61 -1.25 -2.19a5.8 5.8 0 1 1 7.41 0c-0.71 0.58 -1.25 1.29 -1.25 2.19v0.54z'/><rect x='9.55' y='18.27' width='4.91' height='2.23' rx='1.12'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.55 16.49v-0.54c0 -0.89 -0.54 -1.61 -1.25 -2.19a5.8 5.8 0 1 1 7.41 0c-0.71 0.58 -1.25 1.29 -1.25 2.19v0.54z'/><rect x='9.55' y='18.27' width='4.91' height='2.23' rx='1.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.55 16.49v-0.54c0 -0.89 -0.54 -1.61 -1.25 -2.19a5.8 5.8 0 1 1 7.41 0c-0.71 0.58 -1.25 1.29 -1.25 2.19v0.54z'/><rect x='9.55' y='18.27' width='4.91' height='2.23' rx='1.12'/><path d='M10.44 16.49v-3.57l1.56 1.34 1.56 -1.34v3.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
