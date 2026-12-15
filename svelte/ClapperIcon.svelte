<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='4.25' width='15.06' height='4.43' rx='1.77'/><path d='M9.34 4.47 7.57 8.46M13.77 4.47 12 8.46M18.2 4.47 16.43 8.46'/><rect x='4.47' y='10.23' width='15.06' height='9.52' rx='3.1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.47' y='4.25' width='15.06' height='4.43' rx='1.77'/><rect x='4.47' y='10.23' width='15.06' height='9.52' rx='3.1'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.34 4.47 7.57 8.46M13.77 4.47 12 8.46M18.2 4.47 16.43 8.46' stroke-width='1.6'/><path d='M3.14 9.56h17.71' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='4.25' width='15.06' height='4.43' rx='1.77'/><rect x='4.47' y='10.23' width='15.06' height='9.52' rx='3.1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.47' y='4.25' width='15.06' height='4.43' rx='1.77'/><rect x='4.47' y='10.23' width='15.06' height='9.52' rx='3.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.47' y='4.25' width='15.06' height='4.43' rx='1.77'/><path d='M9.34 4.47 7.57 8.46M13.77 4.47 12 8.46M18.2 4.47 16.43 8.46'/><rect x='4.47' y='10.23' width='15.06' height='9.52' rx='3.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
