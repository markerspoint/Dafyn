<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13.56' r='6.94'/><rect x='9.85' y='4.46' width='4.31' height='2.63' rx='0.96'/><path d='M11.04 4.46a0.96 0.96 0 0 1 1.92 0'/><path d='M5.06 13.56q1.39 1.72 2.78 0q1.39 -1.72 2.78 0q1.39 1.72 2.78 0q1.39 -1.72 2.78 0q1.39 1.72 2.78 0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='13.56' r='6.94'/><rect x='9.85' y='4.46' width='4.31' height='2.63' rx='0.96'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.73 13.56q1.32 1.72 2.63 0q1.32 -1.72 2.63 0q1.32 1.72 2.63 0q1.32 -1.72 2.63 0' stroke-width='1.8'/><path d='M9.85 7.33h4.31' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13.56' r='6.94'/><rect x='9.85' y='4.46' width='4.31' height='2.63' rx='0.96'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.04 4.46a0.96 0.96 0 0 1 1.92 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='13.56' r='6.94'/><rect x='9.85' y='4.46' width='4.31' height='2.63' rx='0.96'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='13.56' r='6.94'/><rect x='9.85' y='4.46' width='4.31' height='2.63' rx='0.96'/><path d='M11.04 4.46a0.96 0.96 0 0 1 1.92 0'/><path d='M5.06 13.56q1.39 1.72 2.78 0q1.39 -1.72 2.78 0q1.39 1.72 2.78 0q1.39 -1.72 2.78 0q1.39 1.72 2.78 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
