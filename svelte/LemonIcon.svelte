<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12c1-1 1.5-1.25 2-2.25C6.25 6.75 9 5.25 12 5.25s5.75 1.5 7.25 4.5c.5 1 1 1.25 2 2.25-1 1-1.5 1.25-2 2.25-1.5 3-4.25 4.5-7.25 4.5s-5.75-1.5-7.25-4.5c-.5-1-1-1.25-2-2.25z' transform='rotate(-20 12 12)'/><path d='M8 10a4.5 4.5 0 0 1 3-1.75' transform='rotate(-20 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 10a4.5 4.5 0 0 1 3-1.75' stroke-width='1.6' transform='rotate(-20 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12c1-1 1.5-1.25 2-2.25C6.25 6.75 9 5.25 12 5.25s5.75 1.5 7.25 4.5c.5 1 1 1.25 2 2.25-1 1-1.5 1.25-2 2.25-1.5 3-4.25 4.5-7.25 4.5s-5.75-1.5-7.25-4.5c-.5-1-1-1.25-2-2.25z' transform='rotate(-20 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 12c1-1 1.5-1.25 2-2.25C6.25 6.75 9 5.25 12 5.25s5.75 1.5 7.25 4.5c.5 1 1 1.25 2 2.25-1 1-1.5 1.25-2 2.25-1.5 3-4.25 4.5-7.25 4.5s-5.75-1.5-7.25-4.5c-.5-1-1-1.25-2-2.25z' transform='rotate(-20 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 12c1-1 1.5-1.25 2-2.25C6.25 6.75 9 5.25 12 5.25s5.75 1.5 7.25 4.5c.5 1 1 1.25 2 2.25-1 1-1.5 1.25-2 2.25-1.5 3-4.25 4.5-7.25 4.5s-5.75-1.5-7.25-4.5c-.5-1-1-1.25-2-2.25z' transform='rotate(-20 12 12)'/><path d='M8 10a4.5 4.5 0 0 1 3-1.75' transform='rotate(-20 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
