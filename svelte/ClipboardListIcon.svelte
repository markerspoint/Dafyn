<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 4.5H8.5a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4h-.25'/><rect x='8.75' y='2.75' width='6.5' height='3.75' rx='1.875'/><circle cx='8.75' cy='11.5' r='1' fill='currentColor' stroke='none'/><circle cx='8.75' cy='16' r='1' fill='currentColor' stroke='none'/><path d='M11.5 11.5h4M11.5 16h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2.75' width='6.5' height='3.75' rx='1.875' stroke-width='4.5' fill='black'/><circle cx='8.75' cy='11.5' r='1.4' fill='black' stroke='none'/><circle cx='8.75' cy='16' r='1.4' fill='black' stroke='none'/><path d='M11.5 11.5h4M11.5 16h4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.5' y='4.5' width='15' height='17' rx='4'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='2.75' width='6.5' height='3.75' rx='1.875'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.5' y='4.5' width='15' height='17' rx='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 4.5H8.5a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h7a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4h-.25'/><rect x='8.75' y='2.75' width='6.5' height='3.75' rx='1.875'/><circle cx='8.75' cy='11.5' r='1' fill='currentColor' stroke='none'/><circle cx='8.75' cy='16' r='1' fill='currentColor' stroke='none'/><path d='M11.5 11.5h4M11.5 16h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
