<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 11.76a8.26 8.26 0 0 1 16.51 0 1.46 1.46 0 0 1 -1.46 1.46H5.2A1.46 1.46 0 0 1 3.74 11.76z'/><path d='M9.09 13.22v4.61A2.67 2.67 0 0 0 11.76 20.5h0.49A2.67 2.67 0 0 0 14.91 17.83V13.22'/><circle cx='9.09' cy='8.36' r='1.21'/><circle cx='14.67' cy='9.09' r='0.97'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.09' cy='8.36' r='1.21' fill='black'/><circle cx='14.67' cy='9.09' r='0.97' fill='black'/><path d='M8.11 13.22h7.77' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 11.76a8.26 8.26 0 0 1 16.51 0 1.46 1.46 0 0 1 -1.46 1.46H5.2A1.46 1.46 0 0 1 3.74 11.76z'/><path d='M9.09 13.22v4.61A2.67 2.67 0 0 0 11.76 20.5h0.49A2.67 2.67 0 0 0 14.91 17.83V13.22z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.74 11.76a8.26 8.26 0 0 1 16.51 0 1.46 1.46 0 0 1 -1.46 1.46H5.2A1.46 1.46 0 0 1 3.74 11.76z'/><path d='M9.09 13.22v4.61A2.67 2.67 0 0 0 11.76 20.5h0.49A2.67 2.67 0 0 0 14.91 17.83V13.22z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.74 11.76a8.26 8.26 0 0 1 16.51 0 1.46 1.46 0 0 1 -1.46 1.46H5.2A1.46 1.46 0 0 1 3.74 11.76z'/><path d='M9.09 13.22v4.61A2.67 2.67 0 0 0 11.76 20.5h0.49A2.67 2.67 0 0 0 14.91 17.83V13.22'/><circle cx='9.09' cy='8.36' r='1.21'/><circle cx='14.67' cy='9.09' r='0.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
