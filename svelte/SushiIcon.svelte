<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.06c0 -2.43 2.19 -4.37 5.1 -4.37h8.74a3.16 3.16 0 0 1 3.16 3.16V10.06a1.46 1.46 0 0 1 -1.46 1.46H4.96A1.46 1.46 0 0 1 3.5 10.06z'/><rect x='4.71' y='11.52' width='14.57' height='6.8' rx='3.4'/><path d='M10.54 6.66l-1.21 2.91M14.67 6.66l-1.21 2.91'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 10.06c0 -2.43 2.19 -4.37 5.1 -4.37h8.74a3.16 3.16 0 0 1 3.16 3.16V10.06a1.46 1.46 0 0 1 -1.46 1.46H4.96A1.46 1.46 0 0 1 3.5 10.06z'/><rect x='4.71' y='11.52' width='14.57' height='6.8' rx='3.4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.26 11.52h17.49' stroke-width='1.5'/><path d='M10.54 6.66l-1.21 2.91M14.67 6.66l-1.21 2.91' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.06c0 -2.43 2.19 -4.37 5.1 -4.37h8.74a3.16 3.16 0 0 1 3.16 3.16V10.06a1.46 1.46 0 0 1 -1.46 1.46H4.96A1.46 1.46 0 0 1 3.5 10.06z'/><rect x='4.71' y='11.52' width='14.57' height='6.8' rx='3.4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 10.06c0 -2.43 2.19 -4.37 5.1 -4.37h8.74a3.16 3.16 0 0 1 3.16 3.16V10.06a1.46 1.46 0 0 1 -1.46 1.46H4.96A1.46 1.46 0 0 1 3.5 10.06z'/><rect x='4.71' y='11.52' width='14.57' height='6.8' rx='3.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.06c0 -2.43 2.19 -4.37 5.1 -4.37h8.74a3.16 3.16 0 0 1 3.16 3.16V10.06a1.46 1.46 0 0 1 -1.46 1.46H4.96A1.46 1.46 0 0 1 3.5 10.06z'/><rect x='4.71' y='11.52' width='14.57' height='6.8' rx='3.4'/><path d='M10.54 6.66l-1.21 2.91M14.67 6.66l-1.21 2.91'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
