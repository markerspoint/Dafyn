<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.32 0 -0.64 -0.14 -0.87 -0.37C8.69 17.7 5.57 14.11 5.57 9.93a6.43 6.43 0 0 1 12.86 0c0 4.18 -3.12 7.76 -5.56 10.2-0.23 0.23 -0.55 0.37 -0.87 0.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='9.47' y='7.41' width='5.05' height='5.05' rx='1.15'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5c-0.32 0 -0.64 -0.14 -0.87 -0.37C8.69 17.7 5.57 14.11 5.57 9.93a6.43 6.43 0 0 1 12.86 0c0 4.18 -3.12 7.76 -5.56 10.2-0.23 0.23 -0.55 0.37 -0.87 0.37z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.47' y='7.41' width='5.05' height='5.05' rx='1.15' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.32 0 -0.64 -0.14 -0.87 -0.37C8.69 17.7 5.57 14.11 5.57 9.93a6.43 6.43 0 0 1 12.86 0c0 4.18 -3.12 7.76 -5.56 10.2-0.23 0.23 -0.55 0.37 -0.87 0.37z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5c-0.32 0 -0.64 -0.14 -0.87 -0.37C8.69 17.7 5.57 14.11 5.57 9.93a6.43 6.43 0 0 1 12.86 0c0 4.18 -3.12 7.76 -5.56 10.2-0.23 0.23 -0.55 0.37 -0.87 0.37z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.32 0 -0.64 -0.14 -0.87 -0.37C8.69 17.7 5.57 14.11 5.57 9.93a6.43 6.43 0 0 1 12.86 0c0 4.18 -3.12 7.76 -5.56 10.2-0.23 0.23 -0.55 0.37 -0.87 0.37z'/><rect x='9.47' y='7.41' width='5.05' height='5.05' rx='1.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
