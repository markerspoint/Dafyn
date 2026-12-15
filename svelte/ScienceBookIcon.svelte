<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.89 3.5H8.55a3.45 3.45 0 0 0 -3.45 3.45v10.11a3.45 3.45 0 0 0 3.45 3.45H18.89z'/><path d='M18.89 16.59H8.55a1.95 1.95 0 0 0 0 3.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.08 6.26h3.22M11.54 6.49v2.3L9.7 12.46h5.97l-1.84 -3.68V6.49'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M18.89 3.5H8.55a3.45 3.45 0 0 0 -3.45 3.45v10.11a3.45 3.45 0 0 0 3.45 3.45H18.89z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.35 16.59H8.55a1.95 1.95 0 0 0 0 3.91' stroke-width='1.6'/><path d='M11.54 6.49v2.3L9.7 12.46h5.97l-1.84 -3.68V6.49z' fill='black'/><path d='M11.08 6.26h3.22'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.89 3.5H8.55a3.45 3.45 0 0 0 -3.45 3.45v10.11a3.45 3.45 0 0 0 3.45 3.45H18.89z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.89 3.5H8.55a3.45 3.45 0 0 0 -3.45 3.45v10.11a3.45 3.45 0 0 0 3.45 3.45H18.89z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.89 3.5H8.55a3.45 3.45 0 0 0 -3.45 3.45v10.11a3.45 3.45 0 0 0 3.45 3.45H18.89z'/><path d='M18.89 16.59H8.55a1.95 1.95 0 0 0 0 3.91'/><path d='M11.08 6.26h3.22M11.54 6.49v2.3L9.7 12.46h5.97l-1.84 -3.68V6.49'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
