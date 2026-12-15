<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.66' y='2.91' width='10.51' height='11.43' rx='4.11' transform='rotate(-45 12.92 11.82)'/><path d='M11.32 14.47v4.43a1.6 1.6 0 0 0 3.2 0V14.47' transform='rotate(-45 12.92 11.82)'/><circle cx='6.98' cy='17.99' r='2.51'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.09 14.79h3.66' stroke-width='1.5' transform='rotate(-45 12.92 11.82)'/><circle cx='5.97' cy='17.85' r='0.69' fill='black' stroke='none'/><circle cx='7.8' cy='17.3' r='0.69' fill='black' stroke='none'/><circle cx='7.07' cy='19.22' r='0.69' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.66' y='2.91' width='10.51' height='11.43' rx='4.11' transform='rotate(-45 12.92 11.82)'/><rect x='11.32' y='13.65' width='3.2' height='6.86' rx='1.6' transform='rotate(-45 12.92 11.82)'/><circle cx='6.98' cy='17.99' r='2.51'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.66' y='2.91' width='10.51' height='11.43' rx='4.11' transform='rotate(-45 12.92 11.82)'/><rect x='11.32' y='13.65' width='3.2' height='6.86' rx='1.6' transform='rotate(-45 12.92 11.82)'/><circle cx='6.98' cy='17.99' r='2.51'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.66' y='2.91' width='10.51' height='11.43' rx='4.11' transform='rotate(-45 12.92 11.82)'/><path d='M11.32 14.47v4.43a1.6 1.6 0 0 0 3.2 0V14.47' transform='rotate(-45 12.92 11.82)'/><circle cx='6.98' cy='17.99' r='2.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
