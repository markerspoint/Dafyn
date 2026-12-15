<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.01' y='9.55' width='13.97' height='10.95' rx='4.19'/><path d='M10.14 9.55V7.22h3.73v2.33'/><rect x='9.21' y='3.5' width='5.59' height='3.73' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='8.51' y='13.04' width='6.99' height='3.96' rx='1.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.01' y='9.55' width='13.97' height='10.95' rx='4.19'/><rect x='10.14' y='7.22' width='3.73' height='2.33' rx='0.47'/><rect x='9.21' y='3.5' width='5.59' height='3.73' rx='1.16'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.27 7.22h7.45' stroke-width='1.5'/><rect x='8.51' y='13.04' width='6.99' height='3.96' rx='1.4' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.01' y='9.55' width='13.97' height='10.95' rx='4.19'/><rect x='10.14' y='7.22' width='3.73' height='2.33' rx='0.47'/><rect x='9.21' y='3.5' width='5.59' height='3.73' rx='1.16'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.01' y='9.55' width='13.97' height='10.95' rx='4.19'/><rect x='10.14' y='7.22' width='3.73' height='2.33' rx='0.47'/><rect x='9.21' y='3.5' width='5.59' height='3.73' rx='1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.01' y='9.55' width='13.97' height='10.95' rx='4.19'/><path d='M10.14 9.55V7.22h3.73v2.33'/><rect x='9.21' y='3.5' width='5.59' height='3.73' rx='1.16'/><rect x='8.51' y='13.04' width='6.99' height='3.96' rx='1.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
