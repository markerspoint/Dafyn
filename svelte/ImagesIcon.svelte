<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.57' width='12.4' height='11.96' rx='3.54'/><path d='M8.01 4.47h8.19a3.54 3.54 0 0 1 3.54 3.54v8.19'/><path d='M4.69 17.54l3.19 -3.01a1.33 1.33 0 0 1 1.82 0l4.07 3.9'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='8.68' cy='11.34' r='1.33'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='7.57' width='12.4' height='11.96' rx='3.54'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.68' cy='11.34' r='1.33' fill='black'/><path d='M4.69 17.54l3.19 -3.01a1.33 1.33 0 0 1 1.82 0l4.07 3.9'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.57' width='12.4' height='11.96' rx='3.54'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.01 4.47h8.19a3.54 3.54 0 0 1 3.54 3.54v8.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.57' width='12.4' height='11.96' rx='3.54'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.57' width='12.4' height='11.96' rx='3.54'/><path d='M8.01 4.47h8.19a3.54 3.54 0 0 1 3.54 3.54v8.19'/><circle cx='8.68' cy='11.34' r='1.33'/><path d='M4.69 17.54l3.19 -3.01a1.33 1.33 0 0 1 1.82 0l4.07 3.9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
