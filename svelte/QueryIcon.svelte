<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 9.75V6.5c0 -1.5 -2.7 -2.75 -5.75 -2.75S3.5 5 3.5 6.5v10.5c0 1.5 2.7 2.75 5.75 2.75h0.75'/><path d='M3.5 6.5c0 1.5 2.7 2.75 5.75 2.75S15 8 15 6.5'/><circle cx='15.75' cy='15.5' r='3.75'/><path d='M18.5 18.25l2 2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.5c0 1.5 2.7 2.75 5.75 2.75S15 8 15 6.5'/><circle cx='15.75' cy='15.5' r='3.75' fill='black' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.5c0 -1.5 2.7 -2.75 5.75 -2.75S15 5 15 6.5v10.5c0 1.5 -2.7 2.75 -5.75 2.75S3.5 18.5 3.5 17z'/><circle cx='15.75' cy='15.5' r='3.75'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.75' cy='15.5' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 18.25l2 2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 6.5c0 -1.5 2.7 -2.75 5.75 -2.75S15 5 15 6.5v10.5c0 1.5 -2.7 2.75 -5.75 2.75S3.5 18.5 3.5 17z'/><circle cx='15.75' cy='15.5' r='3.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15 9.75V6.5c0 -1.5 -2.7 -2.75 -5.75 -2.75S3.5 5 3.5 6.5v10.5c0 1.5 2.7 2.75 5.75 2.75h0.75'/><path d='M3.5 6.5c0 1.5 2.7 2.75 5.75 2.75S15 8 15 6.5'/><circle cx='15.75' cy='15.5' r='3.75'/><path d='M18.5 18.25l2 2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
