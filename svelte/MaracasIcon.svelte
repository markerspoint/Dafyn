<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.14' cy='7.26' r='3.64'/><circle cx='16.86' cy='7.26' r='3.64'/><path d='M9.57 9.93 15.4 20.38M14.43 9.93 8.6 20.38M4.96 5.56l4.37 3.4M19.04 5.56l-4.37 3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='7.14' cy='7.26' r='3.64'/><circle cx='16.86' cy='7.26' r='3.64'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.23 5.08l5.59 4.37M19.77 5.08l-5.59 4.37' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.14' cy='7.26' r='3.64'/><circle cx='16.86' cy='7.26' r='3.64'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.57 9.93 15.4 20.38M14.43 9.93 8.6 20.38'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='7.14' cy='7.26' r='3.64'/><circle cx='16.86' cy='7.26' r='3.64'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.14' cy='7.26' r='3.64'/><circle cx='16.86' cy='7.26' r='3.64'/><path d='M9.57 9.93 15.4 20.38M14.43 9.93 8.6 20.38M4.96 5.56l4.37 3.4M19.04 5.56l-4.37 3.4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
