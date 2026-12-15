<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 16.86A7.25 5.75 0 1 1 17.41 9.33L19.13 9.7a1 1 0 0 1 1 1v2.5a1 1 0 0 1 -1 1L17.41 15.08A7.25 5.75 0 0 1 15.38 16.86V19.95h-2.5v-2.17A7.25 5.75 0 0 1 9.38 17.78V19.95h-2.5z'/><path d='M7.38 7.55 7.03 4.05l3.2 2.65'/><path d='M9.88 9.2h3'/><path d='M15.38 10.95h0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.88 9.2h3'/><path d='M15.38 10.95h0.01' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 16.86A7.25 5.75 0 1 1 17.41 9.33L19.13 9.7a1 1 0 0 1 1 1v2.5a1 1 0 0 1 -1 1L17.41 15.08A7.25 5.75 0 0 1 15.38 16.86V19.95h-2.5v-2.17A7.25 5.75 0 0 1 9.38 17.78V19.95h-2.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 7.55 7.03 4.05l3.2 2.65'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.88 16.86A7.25 5.75 0 1 1 17.41 9.33L19.13 9.7a1 1 0 0 1 1 1v2.5a1 1 0 0 1 -1 1L17.41 15.08A7.25 5.75 0 0 1 15.38 16.86V19.95h-2.5v-2.17A7.25 5.75 0 0 1 9.38 17.78V19.95h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 16.86A7.25 5.75 0 1 1 17.41 9.33L19.13 9.7a1 1 0 0 1 1 1v2.5a1 1 0 0 1 -1 1L17.41 15.08A7.25 5.75 0 0 1 15.38 16.86V19.95h-2.5v-2.17A7.25 5.75 0 0 1 9.38 17.78V19.95h-2.5z'/><path d='M7.38 7.55 7.03 4.05l3.2 2.65'/><path d='M9.88 9.2h3'/><path d='M15.38 10.95h0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
