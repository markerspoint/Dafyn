<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='10.11' width='14.17' height='10.39' rx='3.31'/><path d='M7.99 10.11V7.52a4.01 4.01 0 0 1 8.03 0v2.6'/><circle cx='8.93' cy='15.31' r='1.04' fill='currentColor' stroke='none'/><circle cx='12' cy='15.31' r='1.04' fill='currentColor' stroke='none'/><circle cx='15.07' cy='15.31' r='1.04' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.93' cy='15.31' r='1.32' fill='black' stroke='none'/><circle cx='12' cy='15.31' r='1.32' fill='black' stroke='none'/><circle cx='15.07' cy='15.31' r='1.32' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='10.11' width='14.17' height='10.39' rx='3.31'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.99 10.11V7.52a4.01 4.01 0 0 1 8.03 0v2.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.92' y='10.11' width='14.17' height='10.39' rx='3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.92' y='10.11' width='14.17' height='10.39' rx='3.31'/><path d='M7.99 10.11V7.52a4.01 4.01 0 0 1 8.03 0v2.6'/><circle cx='8.93' cy='15.31' r='1.04' fill='currentColor' stroke='none'/><circle cx='12' cy='15.31' r='1.04' fill='currentColor' stroke='none'/><circle cx='15.07' cy='15.31' r='1.04' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
