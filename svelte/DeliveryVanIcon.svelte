<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2V7.5A2.5 2.5 0 0 1 5 5h9.25a2 2 0 0 1 1.6.8l3.9 5.2.4.15a2 2 0 0 1 1.35 1.9V15a2 2 0 0 1-2 2z'/><path d='M14.75 6v5h4.5'/><rect x='6' y='8.5' width='5' height='4.5' rx='1'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='17' r='2' stroke-width='5' fill='black'/><circle cx='17' cy='17' r='2' stroke-width='5' fill='black'/><path d='M14.75 6v5h4.5' stroke-width='1.6'/><rect x='6' y='8.5' width='5' height='4.5' rx='1' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2V7.5A2.5 2.5 0 0 1 5 5h9.25a2 2 0 0 1 1.6.8l3.9 5.2.4.15a2 2 0 0 1 1.35 1.9V15a2 2 0 0 1-2 2z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 17a2 2 0 0 1-2-2V7.5A2.5 2.5 0 0 1 5 5h9.25a2 2 0 0 1 1.6.8l3.9 5.2.4.15a2 2 0 0 1 1.35 1.9V15a2 2 0 0 1-2 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2V7.5A2.5 2.5 0 0 1 5 5h9.25a2 2 0 0 1 1.6.8l3.9 5.2.4.15a2 2 0 0 1 1.35 1.9V15a2 2 0 0 1-2 2z'/><path d='M14.75 6v5h4.5'/><rect x='6' y='8.5' width='5' height='4.5' rx='1'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
