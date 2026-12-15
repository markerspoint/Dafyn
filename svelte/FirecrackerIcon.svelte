<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.6' y='9.47' width='7.35' height='11.03' rx='2.3'/><path d='M6.6 12.69h7.35M6.6 17.28h7.35'/><path d='M10.28 9.47c0 -1.84 1.15 -2.99 2.99 -2.99'/><path d='M14.88 4.65l1.15 -1.15M15.56 6.49h1.84M14.88 8.32l1.15 1.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.6' y='9.47' width='7.35' height='11.03' rx='2.3'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 12.69h5.05M7.75 17.28h5.05' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.6' y='9.47' width='7.35' height='11.03' rx='2.3'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.28 9.47c0 -1.84 1.15 -2.99 2.99 -2.99'/><path d='M14.88 4.65l1.15 -1.15M15.56 6.49h1.84M14.88 8.32l1.15 1.15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.6' y='9.47' width='7.35' height='11.03' rx='2.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.6' y='9.47' width='7.35' height='11.03' rx='2.3'/><path d='M6.6 12.69h7.35M6.6 17.28h7.35'/><path d='M10.28 9.47c0 -1.84 1.15 -2.99 2.99 -2.99'/><path d='M14.88 4.65l1.15 -1.15M15.56 6.49h1.84M14.88 8.32l1.15 1.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
