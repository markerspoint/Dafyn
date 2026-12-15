<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.72 3.72Q9.5 3 10.25 3L13.75 3Q14.5 3 14.28 3.72L13.47 6.28Q13.25 7 12.5 7L11.5 7Q10.75 7 10.53 6.28z'/><path d='M10.75 7L13.25 7L15.29 16.27Q15.5 17.25 14.82 17.98L12.68 20.27Q12 21 11.32 20.27L9.18 17.98Q8.5 17.25 8.71 16.27z'/><path d='M10.5 13l3.5-2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 7h6' stroke-width='1.5'/><path d='M10.5 13l3.5-2.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.72 3.72Q9.5 3 10.25 3L13.75 3Q14.5 3 14.28 3.72L13.47 6.28Q13.25 7 12.5 7L11.5 7Q10.75 7 10.53 6.28z'/><path d='M10.75 7L13.25 7L15.29 16.27Q15.5 17.25 14.82 17.98L12.68 20.27Q12 21 11.32 20.27L9.18 17.98Q8.5 17.25 8.71 16.27z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.72 3.72Q9.5 3 10.25 3L13.75 3Q14.5 3 14.28 3.72L13.47 6.28Q13.25 7 12.5 7L11.5 7Q10.75 7 10.53 6.28z'/><path d='M10.75 7L13.25 7L15.29 16.27Q15.5 17.25 14.82 17.98L12.68 20.27Q12 21 11.32 20.27L9.18 17.98Q8.5 17.25 8.71 16.27z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.72 3.72Q9.5 3 10.25 3L13.75 3Q14.5 3 14.28 3.72L13.47 6.28Q13.25 7 12.5 7L11.5 7Q10.75 7 10.53 6.28z'/><path d='M10.75 7L13.25 7L15.29 16.27Q15.5 17.25 14.82 17.98L12.68 20.27Q12 21 11.32 20.27L9.18 17.98Q8.5 17.25 8.71 16.27z'/><path d='M10.5 13l3.5-2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
