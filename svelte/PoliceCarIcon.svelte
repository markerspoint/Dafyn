<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 17H4.5a2 2 0 0 1-2-2v-2.4a2 2 0 0 1 1.6-1.96l2.3-.47 2.4-3.17A2.5 2.5 0 0 1 10.8 6h4.3a2.5 2.5 0 0 1 2 1l2.3 3.05.85.33a2 2 0 0 1 1.25 1.86V15a2 2 0 0 1-2 2H18M10 17h4'/><circle cx='8' cy='17' r='2'/><circle cx='16' cy='17' r='2'/><path d='M11.25 6V4.75a1.75 1.75 0 0 1 3.5 0V6'/><path d='M5.5 13.25h13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='17' r='2' stroke-width='5' fill='black'/><circle cx='16' cy='17' r='2' stroke-width='5' fill='black'/><path d='M5.5 13.25h13'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2v-2.4a2 2 0 0 1 1.6-1.96l2.3-.47 2.4-3.17A2.5 2.5 0 0 1 10.8 6h4.3a2.5 2.5 0 0 1 2 1l2.3 3.05.85.33a2 2 0 0 1 1.25 1.86V15a2 2 0 0 1-2 2z'/><path d='M11.25 6V4.75a1.75 1.75 0 0 1 3.5 0V6z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8' cy='17' r='2'/><circle cx='16' cy='17' r='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 17a2 2 0 0 1-2-2v-2.4a2 2 0 0 1 1.6-1.96l2.3-.47 2.4-3.17A2.5 2.5 0 0 1 10.8 6h4.3a2.5 2.5 0 0 1 2 1l2.3 3.05.85.33a2 2 0 0 1 1.25 1.86V15a2 2 0 0 1-2 2z'/><path d='M11.25 6V4.75a1.75 1.75 0 0 1 3.5 0V6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 17H4.5a2 2 0 0 1-2-2v-2.4a2 2 0 0 1 1.6-1.96l2.3-.47 2.4-3.17A2.5 2.5 0 0 1 10.8 6h4.3a2.5 2.5 0 0 1 2 1l2.3 3.05.85.33a2 2 0 0 1 1.25 1.86V15a2 2 0 0 1-2 2H18M10 17h4'/><circle cx='8' cy='17' r='2'/><circle cx='16' cy='17' r='2'/><path d='M11.25 6V4.75a1.75 1.75 0 0 1 3.5 0V6'/><path d='M5.5 13.25h13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
