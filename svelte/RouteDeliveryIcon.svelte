<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.06' cy='18.17' r='2.33'/><rect x='14.68' y='3.5' width='5.59' height='5.12' rx='1.4'/><path d='M8.62 18.17h6.29a3.03 3.03 0 0 0 0 -6.05h-6.52a3.03 3.03 0 0 1 0 -6.05H13.51'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='6.06' cy='18.17' r='2.33'/><rect x='14.68' y='3.5' width='5.59' height='5.12' rx='1.4'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.06' cy='18.17' r='0.84' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.06' cy='18.17' r='2.33'/><rect x='14.68' y='3.5' width='5.59' height='5.12' rx='1.4'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.62 18.17h6.29a3.03 3.03 0 0 0 0 -6.05h-6.52a3.03 3.03 0 0 1 0 -6.05H13.51'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.06' cy='18.17' r='2.33'/><rect x='14.68' y='3.5' width='5.59' height='5.12' rx='1.4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.06' cy='18.17' r='2.33'/><rect x='14.68' y='3.5' width='5.59' height='5.12' rx='1.4'/><path d='M8.62 18.17h6.29a3.03 3.03 0 0 0 0 -6.05h-6.52a3.03 3.03 0 0 1 0 -6.05H13.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
