<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.84' y='4.51' width='14.32' height='10.74' rx='2.46'/><rect x='3.5' y='17.03' width='17' height='2.46' rx='1.23'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='8.76' r='1.57'/><path d='M9.09 13.46a2.91 2.91 0 0 1 5.82 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.84' y='4.51' width='14.32' height='10.74' rx='2.46'/><rect x='3.5' y='17.03' width='17' height='2.46' rx='1.23'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.76' r='1.57'/><path d='M9.09 13.46a2.91 2.91 0 0 1 5.82 0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.84' y='4.51' width='14.32' height='10.74' rx='2.46'/><rect x='3.5' y='17.03' width='17' height='2.46' rx='1.23'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.84' y='4.51' width='14.32' height='10.74' rx='2.46'/><rect x='3.5' y='17.03' width='17' height='2.46' rx='1.23'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.84' y='4.51' width='14.32' height='10.74' rx='2.46'/><rect x='3.5' y='17.03' width='17' height='2.46' rx='1.23'/><circle cx='12' cy='8.76' r='1.57'/><path d='M9.09 13.46a2.91 2.91 0 0 1 5.82 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
