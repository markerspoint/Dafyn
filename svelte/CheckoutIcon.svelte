<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='8.78' y='6.49' width='6.43' height='3.22' rx='0.92'/><path d='M9.24 13.84h0.01M12 13.84h0.01M14.76 13.84h0.01M9.24 16.82h0.01M12 16.82h0.01M14.76 16.82h0.01'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='6.49' width='6.43' height='3.22' rx='0.92' fill='black'/><path d='M9.24 13.84h0.01M12 13.84h0.01M14.76 13.84h0.01M9.24 16.82h0.01M12 16.82h0.01M14.76 16.82h0.01' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.57' y='3.5' width='12.86' height='17' rx='3.22'/><rect x='8.78' y='6.49' width='6.43' height='3.22' rx='0.92'/><path d='M9.24 13.84h0.01M12 13.84h0.01M14.76 13.84h0.01M9.24 16.82h0.01M12 16.82h0.01M14.76 16.82h0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
