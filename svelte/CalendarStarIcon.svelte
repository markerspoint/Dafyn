<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/><path d='M3.5 9.75h17'/><path d='M8 3v3.5M16 3v3.5'/><path d='M12 11.65L12.94 13.96L15.42 14.14L13.52 15.74L14.12 18.16L12 16.85L9.88 18.16L10.48 15.74L8.58 14.14L11.06 13.96z' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.75h17' stroke-width='1.5'/><path d='M8 3v3.5M16 3v3.5' stroke-width='3.75'/><path d='M12 11.65L12.94 13.96L15.42 14.14L13.52 15.74L14.12 18.16L12 16.85L9.88 18.16L10.48 15.74L8.58 14.14L11.06 13.96z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 3v3.5M16 3v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='4.75' width='17' height='15.75' rx='4.5'/><path d='M3.5 9.75h17'/><path d='M8 3v3.5M16 3v3.5'/><path d='M12 11.65L12.94 13.96L15.42 14.14L13.52 15.74L14.12 18.16L12 16.85L9.88 18.16L10.48 15.74L8.58 14.14L11.06 13.96z' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
