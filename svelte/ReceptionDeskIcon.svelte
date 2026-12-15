<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.29' r='2.46'/><path d='M7.3 12.56a4.7 4.7 0 0 1 9.39 0'/><rect x='3.5' y='12.56' width='17' height='2.68' rx='1.34'/><path d='M5.29 15.24v3.58A1.34 1.34 0 0 0 6.63 20.16h10.74a1.34 1.34 0 0 0 1.34 -1.34v-3.58'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='6.29' r='2.46'/><path d='M7.3 12.56a4.7 4.7 0 0 1 9.39 0z'/><rect x='3.5' y='12.56' width='17' height='2.68' rx='1.34'/><path d='M5.29 15.24h13.42v3.58a1.34 1.34 0 0 1 -1.34 1.34H6.63a1.34 1.34 0 0 1 -1.34 -1.34z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.86 12.56h10.29' stroke-width='1.5'/><path d='M5.29 15.24h13.42' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.29' r='2.46'/><path d='M7.3 12.56a4.7 4.7 0 0 1 9.39 0z'/><rect x='3.5' y='12.56' width='17' height='2.68' rx='1.34'/><path d='M5.29 15.24h13.42v3.58a1.34 1.34 0 0 1 -1.34 1.34H6.63a1.34 1.34 0 0 1 -1.34 -1.34z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='6.29' r='2.46'/><path d='M7.3 12.56a4.7 4.7 0 0 1 9.39 0z'/><rect x='3.5' y='12.56' width='17' height='2.68' rx='1.34'/><path d='M5.29 15.24h13.42v3.58a1.34 1.34 0 0 1 -1.34 1.34H6.63a1.34 1.34 0 0 1 -1.34 -1.34z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.29' r='2.46'/><path d='M7.3 12.56a4.7 4.7 0 0 1 9.39 0'/><rect x='3.5' y='12.56' width='17' height='2.68' rx='1.34'/><path d='M5.29 15.24v3.58A1.34 1.34 0 0 0 6.63 20.16h10.74a1.34 1.34 0 0 0 1.34 -1.34v-3.58'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
