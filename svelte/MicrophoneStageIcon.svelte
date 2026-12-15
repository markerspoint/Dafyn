<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.09' r='3.59'/><path d='M9.61 10.92h4.79l-0.96 4.07a0.72 0.72 0 0 1 -0.72 0.48h-1.44a0.72 0.72 0 0 1 -0.72 -0.48z'/><path d='M8.65 7.09h6.7M12 15.47v5.03M8.65 20.5h6.7'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='7.09' r='3.59'/><path d='M9.61 10.92h4.79l-0.96 4.07a0.72 0.72 0 0 1 -0.72 0.48h-1.44a0.72 0.72 0 0 1 -0.72 -0.48z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.17 7.09h7.66' stroke-width='1.6'/><path d='M8.65 10.68h6.7' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.09' r='3.59'/><path d='M9.61 10.92h4.79l-0.96 4.07a0.72 0.72 0 0 1 -0.72 0.48h-1.44a0.72 0.72 0 0 1 -0.72 -0.48z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.47v5.03M8.65 20.5h6.7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='7.09' r='3.59'/><path d='M9.61 10.92h4.79l-0.96 4.07a0.72 0.72 0 0 1 -0.72 0.48h-1.44a0.72 0.72 0 0 1 -0.72 -0.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='7.09' r='3.59'/><path d='M9.61 10.92h4.79l-0.96 4.07a0.72 0.72 0 0 1 -0.72 0.48h-1.44a0.72 0.72 0 0 1 -0.72 -0.48z'/><path d='M8.65 7.09h6.7M12 15.47v5.03M8.65 20.5h6.7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
