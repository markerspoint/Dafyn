<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.03' y='3.5' width='11.95' height='17' rx='3.22'/><rect x='8.78' y='9.24' width='6.43' height='5.51' rx='1.61'/><rect x='12.46' y='10.39' width='1.38' height='3.22' rx='0.46' fill='currentColor'/><circle cx='12' cy='6.26' r='0.46' fill='currentColor'/><circle cx='12' cy='17.74' r='0.46' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.78' y='9.24' width='6.43' height='5.51' rx='1.61' fill='black'/><circle cx='12' cy='6.26' r='1.01' fill='black' stroke='none'/><circle cx='12' cy='17.74' r='1.01' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.03' y='3.5' width='11.95' height='17' rx='3.22'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='12' y='10.62' width='1.84' height='2.76' rx='0.46'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.03' y='3.5' width='11.95' height='17' rx='3.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.03' y='3.5' width='11.95' height='17' rx='3.22'/><rect x='8.78' y='9.24' width='6.43' height='5.51' rx='1.61'/><rect x='12.46' y='10.39' width='1.38' height='3.22' rx='0.46' fill='currentColor'/><circle cx='12' cy='6.26' r='0.46' fill='currentColor'/><circle cx='12' cy='17.74' r='0.46' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
