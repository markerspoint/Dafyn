<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='5.5' width='18' height='13.5' rx='3.25'/><path d='M3.75 7.5l5.25 4M20.25 7.5L15 11.5'/><path d='M12 16.64C9.72 15.21 8.68 13.88 8.68 12.46A1.71 1.71 0 0 1 12 11.7A1.71 1.71 0 0 1 15.32 12.46C15.32 13.88 14.28 15.21 12 16.64z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 8l4.5 3.5M19.5 8L15 11.5' stroke-width='1.6'/><path d='M12 16.64C9.72 15.21 8.68 13.88 8.68 12.46A1.71 1.71 0 0 1 12 11.7A1.71 1.71 0 0 1 15.32 12.46C15.32 13.88 14.28 15.21 12 16.64z' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='5.5' width='18' height='13.5' rx='3.25'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.64C9.72 15.21 8.68 13.88 8.68 12.46A1.71 1.71 0 0 1 12 11.7A1.71 1.71 0 0 1 15.32 12.46C15.32 13.88 14.28 15.21 12 16.64z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='5.5' width='18' height='13.5' rx='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='5.5' width='18' height='13.5' rx='3.25'/><path d='M3.75 7.5l5.25 4M20.25 7.5L15 11.5'/><path d='M12 16.64C9.72 15.21 8.68 13.88 8.68 12.46A1.71 1.71 0 0 1 12 11.7A1.71 1.71 0 0 1 15.32 12.46C15.32 13.88 14.28 15.21 12 16.64z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
