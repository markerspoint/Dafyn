<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='2.93'/><path d='M9.07 4.46v15.08M14.93 4.46v15.08M5.3 9.07h3.77M5.3 14.93h3.77M14.93 9.07H18.7M14.93 14.93H18.7'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.22' y='3' width='15.57' height='18' rx='3.4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.24v17.51M15.4 3.24v17.51M4.22 8.6h4.38M4.22 15.4h4.38M15.4 8.6H19.78M15.4 15.4H19.78' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.22' y='3' width='15.57' height='18' rx='3.4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='2.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.3' y='4.25' width='13.41' height='15.5' rx='2.93'/><path d='M9.07 4.46v15.08M14.93 4.46v15.08M5.3 9.07h3.77M5.3 14.93h3.77M14.93 9.07H18.7M14.93 14.93H18.7'/></g>", "color": "<g fill=\"#ddd6fe\" stroke=\"none\"><rect x='4.22' y='3' width='15.57' height='18' rx='3.4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.24v17.51M15.4 3.24v17.51M4.22 8.6h4.38M4.22 15.4h4.38M15.4 8.6H19.78M15.4 15.4H19.78' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"#8b5cf6\" stroke=\"#8b5cf6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.22' y='3' width='15.57' height='18' rx='3.4'/></g></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
