<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.2' y='7.38' width='13.6' height='13.11' rx='3.89'/><rect x='6.66' y='3.5' width='10.69' height='2.91' rx='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 11.03l2.53 1.46v2.91L12 16.85l-2.53 -1.46v-2.91z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.2' y='7.38' width='13.6' height='13.11' rx='3.89'/><rect x='6.66' y='3.5' width='10.69' height='2.91' rx='1.46'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 6.9h10.69' stroke-width='1.4'/><path d='M12 11.03l2.53 1.46v2.91L12 16.85l-2.53 -1.46v-2.91z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.2' y='7.38' width='13.6' height='13.11' rx='3.89'/><rect x='6.66' y='3.5' width='10.69' height='2.91' rx='1.46'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.2' y='7.38' width='13.6' height='13.11' rx='3.89'/><rect x='6.66' y='3.5' width='10.69' height='2.91' rx='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.2' y='7.38' width='13.6' height='13.11' rx='3.89'/><rect x='6.66' y='3.5' width='10.69' height='2.91' rx='1.46'/><path d='M12 11.03l2.53 1.46v2.91L12 16.85l-2.53 -1.46v-2.91z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
