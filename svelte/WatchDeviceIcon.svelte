<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='5.75' width='13' height='12.5' rx='4'/><path d='M8.75 5.75l.4-2.15A1.35 1.35 0 0 1 10.5 2.5h3a1.35 1.35 0 0 1 1.35 1.1l.4 2.15'/><path d='M8.75 18.25l.4 2.15a1.35 1.35 0 0 0 1.35 1.1h3a1.35 1.35 0 0 0 1.35-1.1l.4-2.15'/><path d='M12 9.5V12l1.75 1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.5V12l1.75 1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='5.75' width='13' height='12.5' rx='4'/><path d='M8.75 5.75l.4-2.15A1.35 1.35 0 0 1 10.5 2.5h3a1.35 1.35 0 0 1 1.35 1.1l.4 2.15z'/><path d='M8.75 18.25l.4 2.15a1.35 1.35 0 0 0 1.35 1.1h3a1.35 1.35 0 0 0 1.35-1.1l.4-2.15z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.5' y='5.75' width='13' height='12.5' rx='4'/><path d='M8.75 5.75l.4-2.15A1.35 1.35 0 0 1 10.5 2.5h3a1.35 1.35 0 0 1 1.35 1.1l.4 2.15z'/><path d='M8.75 18.25l.4 2.15a1.35 1.35 0 0 0 1.35 1.1h3a1.35 1.35 0 0 0 1.35-1.1l.4-2.15z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.5' y='5.75' width='13' height='12.5' rx='4'/><path d='M8.75 5.75l.4-2.15A1.35 1.35 0 0 1 10.5 2.5h3a1.35 1.35 0 0 1 1.35 1.1l.4 2.15'/><path d='M8.75 18.25l.4 2.15a1.35 1.35 0 0 0 1.35 1.1h3a1.35 1.35 0 0 0 1.35-1.1l.4-2.15'/><path d='M12 9.5V12l1.75 1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
