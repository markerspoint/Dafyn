<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.79' y='9.79' width='9.96' height='9.96' rx='3.1'/><path d='M12.66 17.76l2.1 -5.54 2.1 5.54M13.33 16.07h2.88'/><path d='M13.77 8.01V7.35a3.1 3.1 0 0 0 -3.1 -3.1H7.35a3.1 3.1 0 0 0 -3.1 3.1v3.32a3.1 3.1 0 0 0 3.1 3.1h0.66'/><path d='M6.46 7.35h4.43M8.68 7.35c0 1.77 -0.71 3.01 -1.99 3.76'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.66 17.76l2.1 -5.54 2.1 5.54M13.33 16.07h2.88' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.79' y='9.79' width='9.96' height='9.96' rx='3.1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.77 8.01V7.35a3.1 3.1 0 0 0 -3.1 -3.1H7.35a3.1 3.1 0 0 0 -3.1 3.1v3.32a3.1 3.1 0 0 0 3.1 3.1h0.66'/><path d='M6.46 7.35h4.43M8.68 7.35c0 1.77 -0.71 3.01 -1.99 3.76'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.79' y='9.79' width='9.96' height='9.96' rx='3.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.79' y='9.79' width='9.96' height='9.96' rx='3.1'/><path d='M12.66 17.76l2.1 -5.54 2.1 5.54M13.33 16.07h2.88'/><path d='M13.77 8.01V7.35a3.1 3.1 0 0 0 -3.1 -3.1H7.35a3.1 3.1 0 0 0 -3.1 3.1v3.32a3.1 3.1 0 0 0 3.1 3.1h0.66'/><path d='M6.46 7.35h4.43M8.68 7.35c0 1.77 -0.71 3.01 -1.99 3.76'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
