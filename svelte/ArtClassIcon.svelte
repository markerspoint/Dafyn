<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a9 9 0 0 0 0 18c1.25 0 2-.75 2-1.75 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.35 0-1 .8-1.75 1.75-1.75H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z'/><circle cx='7.5' cy='11.5' r='1' fill='currentColor'/><circle cx='9.25' cy='7.25' r='1' fill='currentColor'/><circle cx='14.25' cy='7.25' r='1' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='11.5' r='1.5' fill='black' stroke='none'/><circle cx='9.25' cy='7.25' r='1.5' fill='black' stroke='none'/><circle cx='14.25' cy='7.25' r='1.5' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a9 9 0 0 0 0 18c1.25 0 2-.75 2-1.75 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.35 0-1 .8-1.75 1.75-1.75H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3a9 9 0 0 0 0 18c1.25 0 2-.75 2-1.75 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.35 0-1 .8-1.75 1.75-1.75H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3a9 9 0 0 0 0 18c1.25 0 2-.75 2-1.75 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.35 0-1 .8-1.75 1.75-1.75H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z'/><circle cx='7.5' cy='11.5' r='1' fill='currentColor'/><circle cx='9.25' cy='7.25' r='1' fill='currentColor'/><circle cx='14.25' cy='7.25' r='1' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
