<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 3.5h7.35l1.84 2.53v11.95l-1.84 2.53H8.32l-1.84 -2.53v-11.95z'/><path d='M6.49 6.72h11.03M6.49 17.28h11.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.24 12.23c0.92 -0.69 1.84 -0.69 2.76 0s1.84 0.69 2.76 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.32 3.5h7.35l1.84 2.53v11.95l-1.84 2.53H8.32l-1.84 -2.53v-11.95z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 6.72h12.86M5.57 17.28h12.86' stroke-width='1.5'/><path d='M9.24 12.23c0.92 -0.69 1.84 -0.69 2.76 0s1.84 0.69 2.76 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 3.5h7.35l1.84 2.53v11.95l-1.84 2.53H8.32l-1.84 -2.53v-11.95z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.32 3.5h7.35l1.84 2.53v11.95l-1.84 2.53H8.32l-1.84 -2.53v-11.95z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.32 3.5h7.35l1.84 2.53v11.95l-1.84 2.53H8.32l-1.84 -2.53v-11.95z'/><path d='M6.49 6.72h11.03M6.49 17.28h11.03'/><path d='M9.24 12.23c0.92 -0.69 1.84 -0.69 2.76 0s1.84 0.69 2.76 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
