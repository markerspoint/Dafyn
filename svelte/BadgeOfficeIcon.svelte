<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.91 7.39H7.18a2.93 2.93 0 0 0 -2.93 2.93v5.86a2.93 2.93 0 0 0 2.93 2.93h9.64a2.93 2.93 0 0 0 2.93 -2.93v-5.86A2.93 2.93 0 0 0 16.82 7.39H14.09'/><rect x='9.91' y='4.88' width='4.19' height='3.77' rx='1.26'/><path d='M4.25 11.37h15.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.23 15.14h7.54'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='7.39' width='15.5' height='11.73' rx='2.93'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.91' y='4.88' width='4.19' height='3.77' rx='1.26' stroke-width='3.5' fill='black'/><path d='M4.25 11.37h15.5' stroke-width='1.5'/><path d='M8.23 15.14h7.54'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.39' width='15.5' height='11.73' rx='2.93'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.91' y='4.88' width='4.19' height='3.77' rx='1.26'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.39' width='15.5' height='11.73' rx='2.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.91 7.39H7.18a2.93 2.93 0 0 0 -2.93 2.93v5.86a2.93 2.93 0 0 0 2.93 2.93h9.64a2.93 2.93 0 0 0 2.93 -2.93v-5.86A2.93 2.93 0 0 0 16.82 7.39H14.09'/><rect x='9.91' y='4.88' width='4.19' height='3.77' rx='1.26'/><path d='M4.25 11.37h15.5'/><path d='M8.23 15.14h7.54'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
