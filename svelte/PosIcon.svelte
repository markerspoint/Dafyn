<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='7' width='15' height='14.5' rx='3.5'/><path d='M8 7V3.25l1.33.75 1.34-.75 1.33.75 1.33-.75 1.34.75 1.33-.75V7'/><rect x='8' y='10.25' width='8' height='3.5' rx='1.25'/><path d='M9 17.75h.01M12 17.75h.01M15 17.75h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 6.25h12' stroke-width='1.5'/><rect x='8' y='10.25' width='8' height='3.5' rx='1.25' fill='black'/><path d='M9 17.75h.01M12 17.75h.01M15 17.75h.01' stroke-width='2.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='7' width='15' height='14.5' rx='3.5'/><path d='M8 7V3.25l1.33.75 1.34-.75 1.33.75 1.33-.75 1.34.75 1.33-.75V7z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='7' width='15' height='14.5' rx='3.5'/><path d='M8 7V3.25l1.33.75 1.34-.75 1.33.75 1.33-.75 1.34.75 1.33-.75V7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='7' width='15' height='14.5' rx='3.5'/><path d='M8 7V3.25l1.33.75 1.34-.75 1.33.75 1.33-.75 1.34.75 1.33-.75V7'/><rect x='8' y='10.25' width='8' height='3.5' rx='1.25'/><path d='M9 17.75h.01M12 17.75h.01M15 17.75h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
