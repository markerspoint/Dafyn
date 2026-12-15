<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.41' y='11.21' width='3.17' height='2.49' rx='0.68'/><rect x='6.56' y='13.7' width='10.88' height='6.8' rx='2.27'/><path d='M6.56 3.5l4.31 7.71M17.44 3.5l-4.31 7.71'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.73 17.1h4.53'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='10.41' y='11.21' width='3.17' height='2.49' rx='0.68'/><rect x='6.56' y='13.7' width='10.88' height='6.8' rx='2.27'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.73 17.1h4.53'/><path d='M7.47 13.7h9.07' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.41' y='11.21' width='3.17' height='2.49' rx='0.68'/><rect x='6.56' y='13.7' width='10.88' height='6.8' rx='2.27'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.56 3.5l4.31 7.71M17.44 3.5l-4.31 7.71'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.41' y='11.21' width='3.17' height='2.49' rx='0.68'/><rect x='6.56' y='13.7' width='10.88' height='6.8' rx='2.27'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.41' y='11.21' width='3.17' height='2.49' rx='0.68'/><rect x='6.56' y='13.7' width='10.88' height='6.8' rx='2.27'/><path d='M6.56 3.5l4.31 7.71M17.44 3.5l-4.31 7.71'/><path d='M9.73 17.1h4.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
