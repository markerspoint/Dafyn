<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.62' y='3.5' width='4.03' height='17' rx='2.01'/><rect x='11.1' y='5.74' width='4.03' height='14.76' rx='2.01'/><path d='M15.13 11.33c0.22 -2.68 1.79 -4.25 4.25 -4.47 0 2.46 -1.57 4.25 -4.25 4.47z'/><path d='M4.62 9.09h4.03M4.62 14.68h4.03M11.1 11.55h4.03M11.1 16.25h4.03'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.62' y='3.5' width='4.03' height='17' rx='2.01'/><rect x='11.1' y='5.74' width='4.03' height='14.76' rx='2.01'/><path d='M15.13 11.33c0.22 -2.68 1.79 -4.25 4.25 -4.47 0 2.46 -1.57 4.25 -4.25 4.47z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.62 9.09h4.03M4.62 14.68h4.03M11.1 11.55h4.03M11.1 16.25h4.03' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.62' y='3.5' width='4.03' height='17' rx='2.01'/><rect x='11.1' y='5.74' width='4.03' height='14.76' rx='2.01'/><path d='M15.13 11.33c0.22 -2.68 1.79 -4.25 4.25 -4.47 0 2.46 -1.57 4.25 -4.25 4.47z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.62' y='3.5' width='4.03' height='17' rx='2.01'/><rect x='11.1' y='5.74' width='4.03' height='14.76' rx='2.01'/><path d='M15.13 11.33c0.22 -2.68 1.79 -4.25 4.25 -4.47 0 2.46 -1.57 4.25 -4.25 4.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.62' y='3.5' width='4.03' height='17' rx='2.01'/><rect x='11.1' y='5.74' width='4.03' height='14.76' rx='2.01'/><path d='M15.13 11.33c0.22 -2.68 1.79 -4.25 4.25 -4.47 0 2.46 -1.57 4.25 -4.25 4.47z'/><path d='M4.62 9.09h4.03M4.62 14.68h4.03M11.1 11.55h4.03M11.1 16.25h4.03'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
