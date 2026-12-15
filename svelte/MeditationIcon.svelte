<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.75' r='2.25'/><path d='M9.75 8.75h4.5a1.75 1.75 0 0 1 1.75 1.75V15.5H8v-5a1.75 1.75 0 0 1 1.75-1.75z'/><rect x='3.5' y='16' width='17' height='4.5' rx='2.25'/><path d='M8 11 5.25 15M16 11l2.75 4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.9h17' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.75' r='2.25'/><path d='M9.75 8.75h4.5a1.75 1.75 0 0 1 1.75 1.75V15.5H8v-5a1.75 1.75 0 0 1 1.75-1.75z'/><rect x='3.5' y='16' width='17' height='4.5' rx='2.25'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 11 5.25 15M16 11l2.75 4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='4.75' r='2.25'/><path d='M9.75 8.75h4.5a1.75 1.75 0 0 1 1.75 1.75V15.5H8v-5a1.75 1.75 0 0 1 1.75-1.75z'/><rect x='3.5' y='16' width='17' height='4.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='4.75' r='2.25'/><path d='M9.75 8.75h4.5a1.75 1.75 0 0 1 1.75 1.75V15.5H8v-5a1.75 1.75 0 0 1 1.75-1.75z'/><rect x='3.5' y='16' width='17' height='4.5' rx='2.25'/><path d='M8 11 5.25 15M16 11l2.75 4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
