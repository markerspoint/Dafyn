<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.45 5.63a2.12 2.12 0 0 1 4.25 0v7.32h7.08v7.56H8.46a4.01 4.01 0 0 1 -4.01 -4.01z'/><rect x='15.78' y='13.66' width='3.78' height='6.14' rx='1.89'/><path d='M9.88 12.95v7.56'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.45 5.63a2.12 2.12 0 0 1 4.25 0v7.32h7.08v7.56H8.46a4.01 4.01 0 0 1 -4.01 -4.01z'/><rect x='15.78' y='13.66' width='3.78' height='6.14' rx='1.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.88 12.95v7.56' stroke-width='1.6'/><path d='M15.78 13.18v6.85' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.45 5.63a2.12 2.12 0 0 1 4.25 0v7.32h7.08v7.56H8.46a4.01 4.01 0 0 1 -4.01 -4.01z'/><rect x='15.78' y='13.66' width='3.78' height='6.14' rx='1.89'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.45 5.63a2.12 2.12 0 0 1 4.25 0v7.32h7.08v7.56H8.46a4.01 4.01 0 0 1 -4.01 -4.01z'/><rect x='15.78' y='13.66' width='3.78' height='6.14' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.45 5.63a2.12 2.12 0 0 1 4.25 0v7.32h7.08v7.56H8.46a4.01 4.01 0 0 1 -4.01 -4.01z'/><rect x='15.78' y='13.66' width='3.78' height='6.14' rx='1.89'/><path d='M9.88 12.95v7.56'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
