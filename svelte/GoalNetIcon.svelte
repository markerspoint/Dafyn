<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.79V5.62A1.42 1.42 0 0 1 4.92 4.2h14.17A1.42 1.42 0 0 1 20.5 5.62v14.17M7.04 4.2v15.58M16.96 4.2v15.58M3.5 9.87h17M12 4.2v5.67'/><circle cx='12' cy='16.25' r='3.54'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 14.22l1.35 0.98-0.52 1.59h-1.66l-0.52 -1.59z' style='fill:var(--dafyn-secondary,currentColor)' stroke-width='1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='16.25' r='3.54'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.22l1.35 0.98-0.52 1.59h-1.66l-0.52 -1.59z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='16.25' r='3.54'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.79V5.62A1.42 1.42 0 0 1 4.92 4.2h14.17A1.42 1.42 0 0 1 20.5 5.62v14.17M7.04 4.2v15.58M16.96 4.2v15.58M3.5 9.87h17M12 4.2v5.67'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='16.25' r='3.54'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19.79V5.62A1.42 1.42 0 0 1 4.92 4.2h14.17A1.42 1.42 0 0 1 20.5 5.62v14.17M7.04 4.2v15.58M16.96 4.2v15.58M3.5 9.87h17M12 4.2v5.67'/><circle cx='12' cy='16.25' r='3.54'/><path d='M12 14.22l1.35 0.98-0.52 1.59h-1.66l-0.52 -1.59z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
