<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a8.5 8.5 0 0 0 0 17c1.35 0 2.2-.95 2.2-2.05 0-.55-.2-1.05-.55-1.45-.3-.4-.5-.85-.5-1.35 0-1.1.9-2 2-2h2a3.35 3.35 0 0 0 3.35-3.35C20.5 6.95 16.7 3.5 12 3.5z'/><circle cx='7.5' cy='11.5' r='.9' fill='currentColor'/><circle cx='9' cy='7.5' r='.9' fill='currentColor'/><circle cx='13.5' cy='6.75' r='.9' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='7.5' cy='11.5' r='1.35' fill='black' stroke='none'/><circle cx='9' cy='7.5' r='1.35' fill='black' stroke='none'/><circle cx='13.5' cy='6.75' r='1.35' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a8.5 8.5 0 0 0 0 17c1.35 0 2.2-.95 2.2-2.05 0-.55-.2-1.05-.55-1.45-.3-.4-.5-.85-.5-1.35 0-1.1.9-2 2-2h2a3.35 3.35 0 0 0 3.35-3.35C20.5 6.95 16.7 3.5 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5a8.5 8.5 0 0 0 0 17c1.35 0 2.2-.95 2.2-2.05 0-.55-.2-1.05-.55-1.45-.3-.4-.5-.85-.5-1.35 0-1.1.9-2 2-2h2a3.35 3.35 0 0 0 3.35-3.35C20.5 6.95 16.7 3.5 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a8.5 8.5 0 0 0 0 17c1.35 0 2.2-.95 2.2-2.05 0-.55-.2-1.05-.55-1.45-.3-.4-.5-.85-.5-1.35 0-1.1.9-2 2-2h2a3.35 3.35 0 0 0 3.35-3.35C20.5 6.95 16.7 3.5 12 3.5z'/><circle cx='7.5' cy='11.5' r='.9' fill='currentColor'/><circle cx='9' cy='7.5' r='.9' fill='currentColor'/><circle cx='13.5' cy='6.75' r='.9' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
