<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.73 5.81h8.91a2.86 2.86 0 0 1 2.86 2.86v6.67a2.86 2.86 0 0 1 -2.86 2.86H8.73a2.38 2.38 0 0 1 -1.81 -0.84l-2.86 -3.33a2.38 2.38 0 0 1 0 -3.09l2.86 -3.33A2.38 2.38 0 0 1 8.73 5.81z'/><circle cx='8.83' cy='12' r='1.19'/><path d='M12.64 12h4.29'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.83' cy='12' r='1.19' fill='black'/><path d='M12.64 12h4.29'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.73 5.81h8.91a2.86 2.86 0 0 1 2.86 2.86v6.67a2.86 2.86 0 0 1 -2.86 2.86H8.73a2.38 2.38 0 0 1 -1.81 -0.84l-2.86 -3.33a2.38 2.38 0 0 1 0 -3.09l2.86 -3.33A2.38 2.38 0 0 1 8.73 5.81z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.73 5.81h8.91a2.86 2.86 0 0 1 2.86 2.86v6.67a2.86 2.86 0 0 1 -2.86 2.86H8.73a2.38 2.38 0 0 1 -1.81 -0.84l-2.86 -3.33a2.38 2.38 0 0 1 0 -3.09l2.86 -3.33A2.38 2.38 0 0 1 8.73 5.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.73 5.81h8.91a2.86 2.86 0 0 1 2.86 2.86v6.67a2.86 2.86 0 0 1 -2.86 2.86H8.73a2.38 2.38 0 0 1 -1.81 -0.84l-2.86 -3.33a2.38 2.38 0 0 1 0 -3.09l2.86 -3.33A2.38 2.38 0 0 1 8.73 5.81z'/><circle cx='8.83' cy='12' r='1.19'/><path d='M12.64 12h4.29'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
