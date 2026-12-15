<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.62' width='17' height='12.75' rx='3.07'/><path d='M4.21 7.51l4.96 3.78M19.79 7.51L14.83 11.29'/><path d='M12 16.14C9.85 14.79 8.86 13.54 8.86 12.19A1.61 1.61 0 0 1 12 11.48A1.61 1.61 0 0 1 15.14 12.19C15.14 13.54 14.15 14.79 12 16.14z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 7.98l4.25 3.31M19.08 7.98L14.83 11.29' stroke-width='1.6'/><path d='M12 16.14C9.85 14.79 8.86 13.54 8.86 12.19A1.61 1.61 0 0 1 12 11.48A1.61 1.61 0 0 1 15.14 12.19C15.14 13.54 14.15 14.79 12 16.14z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.62' width='17' height='12.75' rx='3.07'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.14C9.85 14.79 8.86 13.54 8.86 12.19A1.61 1.61 0 0 1 12 11.48A1.61 1.61 0 0 1 15.14 12.19C15.14 13.54 14.15 14.79 12 16.14z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5.62' width='17' height='12.75' rx='3.07'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5.62' width='17' height='12.75' rx='3.07'/><path d='M4.21 7.51l4.96 3.78M19.79 7.51L14.83 11.29'/><path d='M12 16.14C9.85 14.79 8.86 13.54 8.86 12.19A1.61 1.61 0 0 1 12 11.48A1.61 1.61 0 0 1 15.14 12.19C15.14 13.54 14.15 14.79 12 16.14z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
