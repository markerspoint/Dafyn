<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3L16.75 8.75H15L18.75 13.75H17L20.5 18.5H3.5L7 13.75H5.25L9 8.75H7.25z'/><rect x='10.25' y='18.5' width='3.5' height='3' rx='.75'/><circle cx='10.5' cy='11.5' r='1' fill='currentColor' stroke='none'/><circle cx='14' cy='15.5' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='11.5' r='1.2' fill='black' stroke='none'/><circle cx='14' cy='15.5' r='1.2' fill='black' stroke='none'/><path d='M10.25 18.5h3.5' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3L16.75 8.75H15L18.75 13.75H17L20.5 18.5H3.5L7 13.75H5.25L9 8.75H7.25z'/><rect x='10.25' y='18.5' width='3.5' height='3' rx='.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3L16.75 8.75H15L18.75 13.75H17L20.5 18.5H3.5L7 13.75H5.25L9 8.75H7.25z'/><rect x='10.25' y='18.5' width='3.5' height='3' rx='.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3L16.75 8.75H15L18.75 13.75H17L20.5 18.5H3.5L7 13.75H5.25L9 8.75H7.25z'/><rect x='10.25' y='18.5' width='3.5' height='3' rx='.75'/><circle cx='10.5' cy='11.5' r='1' fill='currentColor' stroke='none'/><circle cx='14' cy='15.5' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
