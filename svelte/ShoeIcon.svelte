<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.01V7.75A1.65 1.65 0 0 1 5.15 6.1h2.36c0.71 0 1.18 0.47 1.42 1.18 0.47 1.42 1.89 2.12 3.07 2.12h0.47l4.96 2.12c1.89 0.71 3.07 2.12 3.07 4.01v0.47a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89z'/><path d='M3.5 14.83h17'/><path d='M11.53 9.64l-0.94 1.42M14.12 10.35l-0.94 1.42'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.03 14.83h17.94' stroke-width='1.6'/><path d='M11.53 9.64l-0.94 1.42M14.12 10.35l-0.94 1.42' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.01V7.75A1.65 1.65 0 0 1 5.15 6.1h2.36c0.71 0 1.18 0.47 1.42 1.18 0.47 1.42 1.89 2.12 3.07 2.12h0.47l4.96 2.12c1.89 0.71 3.07 2.12 3.07 4.01v0.47a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 16.01V7.75A1.65 1.65 0 0 1 5.15 6.1h2.36c0.71 0 1.18 0.47 1.42 1.18 0.47 1.42 1.89 2.12 3.07 2.12h0.47l4.96 2.12c1.89 0.71 3.07 2.12 3.07 4.01v0.47a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 16.01V7.75A1.65 1.65 0 0 1 5.15 6.1h2.36c0.71 0 1.18 0.47 1.42 1.18 0.47 1.42 1.89 2.12 3.07 2.12h0.47l4.96 2.12c1.89 0.71 3.07 2.12 3.07 4.01v0.47a1.89 1.89 0 0 1 -1.89 1.89H5.39a1.89 1.89 0 0 1 -1.89 -1.89z'/><path d='M3.5 14.83h17'/><path d='M11.53 9.64l-0.94 1.42M14.12 10.35l-0.94 1.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
