<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 16.25 5.5 5.25a1.4 1.4 0 0 1 1.3-1.9h10.4a1.4 1.4 0 0 1 1.3 1.9l-4.25 11z'/><path d='M9.5 16.25v1.5a2.5 2.5 0 0 0 5 0v-1.5'/><path d='M12 3.5v12.5M7.6 10.5h8.8'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.75 16.25 5.5 5.25a1.4 1.4 0 0 1 1.3-1.9h10.4a1.4 1.4 0 0 1 1.3 1.9l-4.25 11z'/><path d='M9.5 16.25h5v1.5a2.5 2.5 0 0 1-5 0z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v12.5M7.6 10.5h8.8' stroke-width='1.6'/><path d='M9 16.25h6' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 16.25 5.5 5.25a1.4 1.4 0 0 1 1.3-1.9h10.4a1.4 1.4 0 0 1 1.3 1.9l-4.25 11z'/><path d='M9.5 16.25h5v1.5a2.5 2.5 0 0 1-5 0z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.75 16.25 5.5 5.25a1.4 1.4 0 0 1 1.3-1.9h10.4a1.4 1.4 0 0 1 1.3 1.9l-4.25 11z'/><path d='M9.5 16.25h5v1.5a2.5 2.5 0 0 1-5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 16.25 5.5 5.25a1.4 1.4 0 0 1 1.3-1.9h10.4a1.4 1.4 0 0 1 1.3 1.9l-4.25 11z'/><path d='M9.5 16.25v1.5a2.5 2.5 0 0 0 5 0v-1.5'/><path d='M12 3.5v12.5M7.6 10.5h8.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
