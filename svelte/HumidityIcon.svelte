<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5C9.73 6.22 5.65 10.3 5.65 14.16a6.35 6.35 0 0 0 12.69 0C18.35 10.3 14.27 6.22 12 3.5z'/><circle cx='14.49' cy='17.56' r='0.68'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.72 11.21l-5.44 7.03'/><circle cx='9.51' cy='11.89' r='0.68'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5C9.73 6.22 5.65 10.3 5.65 14.16a6.35 6.35 0 0 0 12.69 0C18.35 10.3 14.27 6.22 12 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.72 11.21l-5.44 7.03' stroke-width='1.8'/><circle cx='9.51' cy='11.89' r='0.68' fill='black'/><circle cx='14.49' cy='17.56' r='0.68' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5C9.73 6.22 5.65 10.3 5.65 14.16a6.35 6.35 0 0 0 12.69 0C18.35 10.3 14.27 6.22 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5C9.73 6.22 5.65 10.3 5.65 14.16a6.35 6.35 0 0 0 12.69 0C18.35 10.3 14.27 6.22 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5C9.73 6.22 5.65 10.3 5.65 14.16a6.35 6.35 0 0 0 12.69 0C18.35 10.3 14.27 6.22 12 3.5z'/><path d='M14.72 11.21l-5.44 7.03'/><circle cx='9.51' cy='11.89' r='0.68'/><circle cx='14.49' cy='17.56' r='0.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
