<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.29' width='17' height='10.86' rx='3.07'/><path d='M11.53 9.29V5.75a1.89 1.89 0 0 1 1.89 -1.89h3.31a1.89 1.89 0 0 1 1.89 1.89V9.29'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='6.1' y='11.88' width='3.07' height='5.67' rx='1.53'/><path d='M12.47 13.06h4.72M12.47 16.37h4.72'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='9.29' width='17' height='10.86' rx='3.07'/><path d='M11.53 9.29V5.75a1.89 1.89 0 0 1 1.89 -1.89h3.31a1.89 1.89 0 0 1 1.89 1.89V9.29z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.1' y='11.88' width='3.07' height='5.67' rx='1.53' stroke-width='1.6'/><path d='M12.47 13.06h4.72M12.47 16.37h4.72'/><path d='M11.53 9.29h7.08' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.29' width='17' height='10.86' rx='3.07'/><path d='M11.53 9.29V5.75a1.89 1.89 0 0 1 1.89 -1.89h3.31a1.89 1.89 0 0 1 1.89 1.89V9.29z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.29' width='17' height='10.86' rx='3.07'/><path d='M11.53 9.29V5.75a1.89 1.89 0 0 1 1.89 -1.89h3.31a1.89 1.89 0 0 1 1.89 1.89V9.29z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.29' width='17' height='10.86' rx='3.07'/><path d='M11.53 9.29V5.75a1.89 1.89 0 0 1 1.89 -1.89h3.31a1.89 1.89 0 0 1 1.89 1.89V9.29'/><rect x='6.1' y='11.88' width='3.07' height='5.67' rx='1.53'/><path d='M12.47 13.06h4.72M12.47 16.37h4.72'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
