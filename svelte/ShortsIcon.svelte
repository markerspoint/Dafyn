<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4L6.5 4Q5 4 4.78 5.48L3.15 16.51Q3 17.5 3.99 17.6L9.26 18.15Q10.25 18.25 10.5 17.28L11.87 11.98Q12 11.5 12.13 11.98L13.5 17.28Q13.75 18.25 14.74 18.15L20.01 17.6Q21 17.5 20.85 16.51L19.22 5.48Q19 4 17.5 4z'/><path d='M5 7.5h14'/><path d='M12 7.5v3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 7.5h16' stroke-width='1.5'/><path d='M12 7.5v3' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4L6.5 4Q5 4 4.78 5.48L3.15 16.51Q3 17.5 3.99 17.6L9.26 18.15Q10.25 18.25 10.5 17.28L11.87 11.98Q12 11.5 12.13 11.98L13.5 17.28Q13.75 18.25 14.74 18.15L20.01 17.6Q21 17.5 20.85 16.51L19.22 5.48Q19 4 17.5 4z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 4L6.5 4Q5 4 4.78 5.48L3.15 16.51Q3 17.5 3.99 17.6L9.26 18.15Q10.25 18.25 10.5 17.28L11.87 11.98Q12 11.5 12.13 11.98L13.5 17.28Q13.75 18.25 14.74 18.15L20.01 17.6Q21 17.5 20.85 16.51L19.22 5.48Q19 4 17.5 4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 4L6.5 4Q5 4 4.78 5.48L3.15 16.51Q3 17.5 3.99 17.6L9.26 18.15Q10.25 18.25 10.5 17.28L11.87 11.98Q12 11.5 12.13 11.98L13.5 17.28Q13.75 18.25 14.74 18.15L20.01 17.6Q21 17.5 20.85 16.51L19.22 5.48Q19 4 17.5 4z'/><path d='M5 7.5h14'/><path d='M12 7.5v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
