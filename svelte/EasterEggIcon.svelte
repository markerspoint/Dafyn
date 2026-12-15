<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.75 0 7 5.25 7 10 0 4.5-3 7.75-7 7.75s-7-3.25-7-7.75c0-4.75 3.25-10 7-10z'/><path d='M5.1 12l2.31 1.5 2.31-1.5 2.31 1.5 2.31-1.5 2.31 1.5 2.31-1.5'/><circle cx='12' cy='7.75' r='1' fill='currentColor' stroke='none'/><circle cx='12' cy='17' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 12.75l1.5-.9 2.3 1.5 2.3-1.5 2.3 1.5 1.5-.9' stroke-width='1.6'/><circle cx='12' cy='7.75' r='1.2' fill='black' stroke='none'/><circle cx='12' cy='17' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.75 0 7 5.25 7 10 0 4.5-3 7.75-7 7.75s-7-3.25-7-7.75c0-4.75 3.25-10 7-10z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c3.75 0 7 5.25 7 10 0 4.5-3 7.75-7 7.75s-7-3.25-7-7.75c0-4.75 3.25-10 7-10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3.75 0 7 5.25 7 10 0 4.5-3 7.75-7 7.75s-7-3.25-7-7.75c0-4.75 3.25-10 7-10z'/><path d='M5.1 12l2.31 1.5 2.31-1.5 2.31 1.5 2.31-1.5 2.31 1.5 2.31-1.5'/><circle cx='12' cy='7.75' r='1' fill='currentColor' stroke='none'/><circle cx='12' cy='17' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
