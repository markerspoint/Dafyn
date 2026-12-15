<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.75' cy='18.25' r='2.75'/><path d='M17.5 11c-2.1-2.1-3.5-3.7-3.5-5.4a3.5 3.5 0 0 1 7 0c0 1.7-1.4 3.3-3.5 5.4z'/><circle cx='17.5' cy='5.6' r='1'/><path d='M8.5 18.25h7.75a2.75 2.75 0 0 0 0-5.5h-8.5a2.75 2.75 0 0 1 0-5.5H11'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.5' cy='5.6' r='1.1' fill='black' stroke='none'/><circle cx='5.75' cy='18.25' r='0.9' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.75' cy='18.25' r='2.75'/><path d='M17.5 11c-2.1-2.1-3.5-3.7-3.5-5.4a3.5 3.5 0 0 1 7 0c0 1.7-1.4 3.3-3.5 5.4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 18.25h7.75a2.75 2.75 0 0 0 0-5.5h-8.5a2.75 2.75 0 0 1 0-5.5H11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='5.75' cy='18.25' r='2.75'/><path d='M17.5 11c-2.1-2.1-3.5-3.7-3.5-5.4a3.5 3.5 0 0 1 7 0c0 1.7-1.4 3.3-3.5 5.4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='5.75' cy='18.25' r='2.75'/><path d='M17.5 11c-2.1-2.1-3.5-3.7-3.5-5.4a3.5 3.5 0 0 1 7 0c0 1.7-1.4 3.3-3.5 5.4z'/><circle cx='17.5' cy='5.6' r='1'/><path d='M8.5 18.25h7.75a2.75 2.75 0 0 0 0-5.5h-8.5a2.75 2.75 0 0 1 0-5.5H11'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
