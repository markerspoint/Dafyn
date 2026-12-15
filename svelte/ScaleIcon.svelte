<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='3.25' rx='1.6'/><path d='M12 6.25V9.5'/><path d='M5.25 9.5h13.5c1.2 0 2.1 1.05 1.95 2.25l-.8 6.6a2.5 2.5 0 0 1-2.5 2.15H6.6a2.5 2.5 0 0 1-2.5-2.15l-.8-6.6C3.15 10.55 4.05 9.5 5.25 9.5z'/><circle cx='12' cy='15' r='3'/><path d='M12 15l1.5-1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='15' r='3' stroke-width='1.8'/><path d='M12 15l1.5-1.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='3.25' rx='1.6'/><path d='M5.25 9.5h13.5c1.2 0 2.1 1.05 1.95 2.25l-.8 6.6a2.5 2.5 0 0 1-2.5 2.15H6.6a2.5 2.5 0 0 1-2.5-2.15l-.8-6.6C3.15 10.55 4.05 9.5 5.25 9.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25V9.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='3' width='15' height='3.25' rx='1.6'/><path d='M5.25 9.5h13.5c1.2 0 2.1 1.05 1.95 2.25l-.8 6.6a2.5 2.5 0 0 1-2.5 2.15H6.6a2.5 2.5 0 0 1-2.5-2.15l-.8-6.6C3.15 10.55 4.05 9.5 5.25 9.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='3' width='15' height='3.25' rx='1.6'/><path d='M12 6.25V9.5'/><path d='M5.25 9.5h13.5c1.2 0 2.1 1.05 1.95 2.25l-.8 6.6a2.5 2.5 0 0 1-2.5 2.15H6.6a2.5 2.5 0 0 1-2.5-2.15l-.8-6.6C3.15 10.55 4.05 9.5 5.25 9.5z'/><circle cx='12' cy='15' r='3'/><path d='M12 15l1.5-1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
