<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 3.5h10.2a1.94 1.94 0 0 1 1.8 1.21 7.77 7.77 0 1 1 -13.79 0A1.94 1.94 0 0 1 6.9 3.5z'/><path d='M12 17.1V20.5'/><circle cx='8.6' cy='8.6' r='0.83' fill='currentColor'/><circle cx='15.4' cy='8.6' r='0.83' fill='currentColor'/><circle cx='9.57' cy='13.22' r='0.83' fill='currentColor'/><circle cx='14.43' cy='13.22' r='0.83' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.6' cy='8.6' r='1.55' fill='black' stroke='none'/><circle cx='15.4' cy='8.6' r='1.55' fill='black' stroke='none'/><circle cx='9.57' cy='13.22' r='1.55' fill='black' stroke='none'/><circle cx='14.43' cy='13.22' r='1.55' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 3.5h10.2a1.94 1.94 0 0 1 1.8 1.21 7.77 7.77 0 1 1 -13.79 0A1.94 1.94 0 0 1 6.9 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.1V20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.9 3.5h10.2a1.94 1.94 0 0 1 1.8 1.21 7.77 7.77 0 1 1 -13.79 0A1.94 1.94 0 0 1 6.9 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.9 3.5h10.2a1.94 1.94 0 0 1 1.8 1.21 7.77 7.77 0 1 1 -13.79 0A1.94 1.94 0 0 1 6.9 3.5z'/><path d='M12 17.1V20.5'/><circle cx='8.6' cy='8.6' r='0.83' fill='currentColor'/><circle cx='15.4' cy='8.6' r='0.83' fill='currentColor'/><circle cx='9.57' cy='13.22' r='0.83' fill='currentColor'/><circle cx='14.43' cy='13.22' r='0.83' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
