<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.21 15.3a4.01 5.19 0 0 1 7.79 -1.42A4.01 5.19 0 0 1 19.79 15.3z'/><rect x='3.5' y='15.3' width='17' height='3.78' rx='1.89'/><path d='M12 13.89V15.3'/><path d='M6.1 11.76 6.81 4.91M17.9 11.76 17.19 4.91'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M4.21 15.3a4.01 5.19 0 0 1 7.79 -1.42A4.01 5.19 0 0 1 19.79 15.3z'/><rect x='3.5' y='15.3' width='17' height='3.78' rx='1.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.56 15.3h18.89' stroke-width='1.5'/><path d='M12 13.89V15.3' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.21 15.3a4.01 5.19 0 0 1 7.79 -1.42A4.01 5.19 0 0 1 19.79 15.3z'/><rect x='3.5' y='15.3' width='17' height='3.78' rx='1.89'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.1 11.76 6.81 4.91M17.9 11.76 17.19 4.91'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.21 15.3a4.01 5.19 0 0 1 7.79 -1.42A4.01 5.19 0 0 1 19.79 15.3z'/><rect x='3.5' y='15.3' width='17' height='3.78' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.21 15.3a4.01 5.19 0 0 1 7.79 -1.42A4.01 5.19 0 0 1 19.79 15.3z'/><rect x='3.5' y='15.3' width='17' height='3.78' rx='1.89'/><path d='M12 13.89V15.3'/><path d='M6.1 11.76 6.81 4.91M17.9 11.76 17.19 4.91'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
