<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 17.25c0-3.25 1.5-4.75 3.75-6.25l-2.75.25-1.9 1.6a1.2 1.2 0 0 1-1.65-.05l-.6-.65a1.2 1.2 0 0 1-.05-1.55l3.9-5.1c1-1.3 2.4-2.25 4-2.5l.8-1.25 1.15 1.6c2.4 1.35 3.85 3.9 3.85 7.15v6.75'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><circle cx='11.75' cy='7' r='1.05' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 17.25h9' stroke-width='1.5'/><circle cx='11.75' cy='7' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 17.25c0-3.25 1.5-4.75 3.75-6.25l-2.75.25-1.9 1.6a1.2 1.2 0 0 1-1.65-.05l-.6-.65a1.2 1.2 0 0 1-.05-1.55l3.9-5.1c1-1.3 2.4-2.25 4-2.5l.8-1.25 1.15 1.6c2.4 1.35 3.85 3.9 3.85 7.15v6.75z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.25 17.25c0-3.25 1.5-4.75 3.75-6.25l-2.75.25-1.9 1.6a1.2 1.2 0 0 1-1.65-.05l-.6-.65a1.2 1.2 0 0 1-.05-1.55l3.9-5.1c1-1.3 2.4-2.25 4-2.5l.8-1.25 1.15 1.6c2.4 1.35 3.85 3.9 3.85 7.15v6.75z'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 17.25c0-3.25 1.5-4.75 3.75-6.25l-2.75.25-1.9 1.6a1.2 1.2 0 0 1-1.65-.05l-.6-.65a1.2 1.2 0 0 1-.05-1.55l3.9-5.1c1-1.3 2.4-2.25 4-2.5l.8-1.25 1.15 1.6c2.4 1.35 3.85 3.9 3.85 7.15v6.75'/><rect x='5.5' y='17.25' width='13' height='3.75' rx='1.875'/><circle cx='11.75' cy='7' r='1.05' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
