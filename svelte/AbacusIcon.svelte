<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='3.01'/><path d='M4.68 9.42h14.64M4.68 14.58h14.64'/><circle cx='8.12' cy='9.42' r='1.29' fill='currentColor'/><circle cx='11.35' cy='9.42' r='1.29' fill='currentColor'/><circle cx='15.01' cy='14.58' r='1.29' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.68 9.42h14.64M4.68 14.58h14.64'/><circle cx='8.12' cy='9.42' r='2.15' fill='black'/><circle cx='11.35' cy='9.42' r='2.15' fill='black'/><circle cx='15.01' cy='14.58' r='2.15' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='3.01'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.12' cy='9.42' r='1.08'/><circle cx='11.35' cy='9.42' r='1.08'/><circle cx='15.01' cy='14.58' r='1.08'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='3.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='3.01'/><path d='M4.68 9.42h14.64M4.68 14.58h14.64'/><circle cx='8.12' cy='9.42' r='1.29' fill='currentColor'/><circle cx='11.35' cy='9.42' r='1.29' fill='currentColor'/><circle cx='15.01' cy='14.58' r='1.29' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
