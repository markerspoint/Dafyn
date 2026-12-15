<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.95a8.5 8.5 0 0 1 17 0v0.24A2.36 2.36 0 0 1 18.14 17.55h-12.28A2.36 2.36 0 0 1 3.5 15.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 14l3.54 -4.01'/><circle cx='12' cy='14' r='1.18' style='fill:var(--dafyn-secondary,currentColor)'/><path d='M6.81 13.3h0.47M12 8.57V9.05'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 14.95a8.5 8.5 0 0 1 17 0v0.24A2.36 2.36 0 0 1 18.14 17.55h-12.28A2.36 2.36 0 0 1 3.5 15.19z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14l3.54 -4.01' stroke-width='2.2'/><circle cx='12' cy='14' r='1.89' fill='black' stroke='none'/><path d='M6.81 13.3h0.47M12 8.57V9.05'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.95a8.5 8.5 0 0 1 17 0v0.24A2.36 2.36 0 0 1 18.14 17.55h-12.28A2.36 2.36 0 0 1 3.5 15.19z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 14.95a8.5 8.5 0 0 1 17 0v0.24A2.36 2.36 0 0 1 18.14 17.55h-12.28A2.36 2.36 0 0 1 3.5 15.19z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14.95a8.5 8.5 0 0 1 17 0v0.24A2.36 2.36 0 0 1 18.14 17.55h-12.28A2.36 2.36 0 0 1 3.5 15.19z'/><path d='M12 14l3.54 -4.01'/><circle cx='12' cy='14' r='1.18' fill='currentColor'/><path d='M6.81 13.3h0.47M12 8.57V9.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
