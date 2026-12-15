<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3 0 4.75 3.5 5.75 6.5.6 1.75 2.5 3.5 2.5 6.25 0 3-2.75 5.75-8.25 5.75S3.75 18.5 3.75 15.5c0-2.75 1.9-4.5 2.5-6.25C7.25 6.25 9 2.75 12 2.75z'/><circle cx='12' cy='14.75' r='3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.75' r='3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3 0 4.75 3.5 5.75 6.5.6 1.75 2.5 3.5 2.5 6.25 0 3-2.75 5.75-8.25 5.75S3.75 18.5 3.75 15.5c0-2.75 1.9-4.5 2.5-6.25C7.25 6.25 9 2.75 12 2.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 2.75c3 0 4.75 3.5 5.75 6.5.6 1.75 2.5 3.5 2.5 6.25 0 3-2.75 5.75-8.25 5.75S3.75 18.5 3.75 15.5c0-2.75 1.9-4.5 2.5-6.25C7.25 6.25 9 2.75 12 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.75c3 0 4.75 3.5 5.75 6.5.6 1.75 2.5 3.5 2.5 6.25 0 3-2.75 5.75-8.25 5.75S3.75 18.5 3.75 15.5c0-2.75 1.9-4.5 2.5-6.25C7.25 6.25 9 2.75 12 2.75z'/><circle cx='12' cy='14.75' r='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
