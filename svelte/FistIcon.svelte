<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 20v-4.25c-2 -0.75 -3.25 -2.5 -3.25 -4.75V6.75A2.75 2.75 0 0 1 7.5 4h9a2.75 2.75 0 0 1 2.75 2.75v4.75c0 2 -1.25 3.6 -3.25 4.25V20'/><path d='M9 4v3.75M12.25 4v3.75M15.5 4v3.75M4.75 9.75h7.25a1.75 1.75 0 0 1 0 3.5H9.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8 20v-4.25c-2 -0.75 -3.25 -2.5 -3.25 -4.75V6.75A2.75 2.75 0 0 1 7.5 4h9a2.75 2.75 0 0 1 2.75 2.75v4.75c0 2 -1.25 3.6 -3.25 4.25V20z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4v3.75M12.25 4v3.75M15.5 4v3.75M4.75 9.75h7.25a1.75 1.75 0 0 1 0 3.5H9.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 20v-4.25c-2 -0.75 -3.25 -2.5 -3.25 -4.75V6.75A2.75 2.75 0 0 1 7.5 4h9a2.75 2.75 0 0 1 2.75 2.75v4.75c0 2 -1.25 3.6 -3.25 4.25V20z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 20v-4.25c-2 -0.75 -3.25 -2.5 -3.25 -4.75V6.75A2.75 2.75 0 0 1 7.5 4h9a2.75 2.75 0 0 1 2.75 2.75v4.75c0 2 -1.25 3.6 -3.25 4.25V20z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 20v-4.25c-2 -0.75 -3.25 -2.5 -3.25 -4.75V6.75A2.75 2.75 0 0 1 7.5 4h9a2.75 2.75 0 0 1 2.75 2.75v4.75c0 2 -1.25 3.6 -3.25 4.25V20'/><path d='M9 4v3.75M12.25 4v3.75M15.5 4v3.75M4.75 9.75h7.25a1.75 1.75 0 0 1 0 3.5H9.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
