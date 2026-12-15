<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.86 19.48L11.29 6.61Q12 5.39 12.71 6.61L20.14 19.48Q20.74 20.5 19.56 20.5L4.44 20.5Q3.26 20.5 3.86 19.48z'/><path d='M12 11.05 8.93 20.5M12 11.05l3.07 9.44'/><path d='M12 5.39 10.35 3.5M12 5.39l1.65 -1.89'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.86 19.48L11.29 6.61Q12 5.39 12.71 6.61L20.14 19.48Q20.74 20.5 19.56 20.5L4.44 20.5Q3.26 20.5 3.86 19.48z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11.05 8.93 20.5h6.14z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.86 19.48L11.29 6.61Q12 5.39 12.71 6.61L20.14 19.48Q20.74 20.5 19.56 20.5L4.44 20.5Q3.26 20.5 3.86 19.48z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.39 10.35 3.5M12 5.39l1.65 -1.89'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.86 19.48L11.29 6.61Q12 5.39 12.71 6.61L20.14 19.48Q20.74 20.5 19.56 20.5L4.44 20.5Q3.26 20.5 3.86 19.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.86 19.48L11.29 6.61Q12 5.39 12.71 6.61L20.14 19.48Q20.74 20.5 19.56 20.5L4.44 20.5Q3.26 20.5 3.86 19.48z'/><path d='M12 11.05 8.93 20.5M12 11.05l3.07 9.44'/><path d='M12 5.39 10.35 3.5M12 5.39l1.65 -1.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
