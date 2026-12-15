<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.5c2.25-3.4 5.45-5.25 9.25-5.25s7 1.85 9.25 5.25c-2.25 3.4-5.45 5.25-9.25 5.25s-7-1.85-9.25-5.25z'/><path d='M12 2.5c1.35 1.55 2.1 2.75 2.1 3.75a2.1 2.1 0 0 1-4.2 0c0-1 .75-2.2 2.1-3.75z'/><circle cx='12' cy='14.5' r='2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.5' r='2.5' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.5c2.25-3.4 5.45-5.25 9.25-5.25s7 1.85 9.25 5.25c-2.25 3.4-5.45 5.25-9.25 5.25s-7-1.85-9.25-5.25z'/><path d='M12 2.5c1.35 1.55 2.1 2.75 2.1 3.75a2.1 2.1 0 0 1-4.2 0c0-1 .75-2.2 2.1-3.75z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='14.5' r='.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 14.5c2.25-3.4 5.45-5.25 9.25-5.25s7 1.85 9.25 5.25c-2.25 3.4-5.45 5.25-9.25 5.25s-7-1.85-9.25-5.25z'/><path d='M12 2.5c1.35 1.55 2.1 2.75 2.1 3.75a2.1 2.1 0 0 1-4.2 0c0-1 .75-2.2 2.1-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 14.5c2.25-3.4 5.45-5.25 9.25-5.25s7 1.85 9.25 5.25c-2.25 3.4-5.45 5.25-9.25 5.25s-7-1.85-9.25-5.25z'/><path d='M12 2.5c1.35 1.55 2.1 2.75 2.1 3.75a2.1 2.1 0 0 1-4.2 0c0-1 .75-2.2 2.1-3.75z'/><circle cx='12' cy='14.5' r='2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
