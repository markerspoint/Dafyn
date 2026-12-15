<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.41' width='10.57' height='12.41' rx='2.53'/><path d='M8.78 7.41v3.22'/><rect x='15.91' y='4.19' width='4.59' height='15.62' rx='2.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='17.28' y='12' width='1.84' height='6.43' rx='0.92' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='7.41' width='10.57' height='12.41' rx='2.53'/><rect x='15.91' y='4.19' width='4.59' height='15.62' rx='2.3'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 7.86v2.3' stroke-width='1.6'/><rect x='17.28' y='5.57' width='1.84' height='4.82' rx='0.92' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.41' width='10.57' height='12.41' rx='2.53'/><rect x='15.91' y='4.19' width='4.59' height='15.62' rx='2.3'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='7.41' width='10.57' height='12.41' rx='2.53'/><rect x='15.91' y='4.19' width='4.59' height='15.62' rx='2.3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='7.41' width='10.57' height='12.41' rx='2.53'/><path d='M8.78 7.41v3.22'/><rect x='15.91' y='4.19' width='4.59' height='15.62' rx='2.3'/><rect x='17.28' y='12' width='1.84' height='6.43' rx='0.92' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
