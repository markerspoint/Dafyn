<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.55' y='3.5' width='14.9' height='6.52' rx='3.26'/><path d='M8.27 6.76h7.45'/><path d='M6.64 10.02 6.41 20.5h3.96l0.23 -10.48'/><path d='M12 10.02l1.4 9.78 3.96 -0.7-1.4 -9.08'/><path d='M6.41 17.24h3.96M12.93 16.78l3.96 -0.47'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.27 6.76h7.45'/><path d='M5.48 10.02h11.18' stroke-width='1.5'/><path d='M11.3 10.26v10.25' stroke-width='1.5'/><path d='M5.95 17.24h4.66M12.7 16.78l4.66 -0.56' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.55' y='3.5' width='14.9' height='6.52' rx='3.26'/><path d='M6.64 10.02L10.6 10.02L10.39 19.57Q10.37 20.5 9.44 20.5L7.34 20.5Q6.41 20.5 6.43 19.57z'/><path d='M12 10.02L15.96 10.02L17.22 18.18Q17.36 19.11 16.44 19.26L14.31 19.65Q13.4 19.8 13.27 18.88z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.55' y='3.5' width='14.9' height='6.52' rx='3.26'/><path d='M6.64 10.02L10.6 10.02L10.39 19.57Q10.37 20.5 9.44 20.5L7.34 20.5Q6.41 20.5 6.43 19.57z'/><path d='M12 10.02L15.96 10.02L17.22 18.18Q17.36 19.11 16.44 19.26L14.31 19.65Q13.4 19.8 13.27 18.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.55' y='3.5' width='14.9' height='6.52' rx='3.26'/><path d='M8.27 6.76h7.45'/><path d='M6.64 10.02 6.41 20.5h3.96l0.23 -10.48'/><path d='M12 10.02l1.4 9.78 3.96 -0.7-1.4 -9.08'/><path d='M6.41 17.24h3.96M12.93 16.78l3.96 -0.47'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
