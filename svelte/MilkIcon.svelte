<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 5.62h5.67l2.83 4.25v8.26a2.36 2.36 0 0 1 -2.36 2.36h-6.61A2.36 2.36 0 0 1 6.33 18.14V9.87z'/><rect x='9.17' y='3.5' width='5.67' height='2.12' rx='0.94'/><path d='M6.33 9.87h11.33'/><path d='M12 12.23c1.32 1.51 2.12 2.74 2.12 3.87a2.12 2.12 0 0 1 -4.25 0c0 -1.13 0.8 -2.36 2.12 -3.87z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 9.87h13.22M8.22 5.62h7.56' stroke-width='1.5'/><path d='M12 12.23c1.32 1.51 2.12 2.74 2.12 3.87a2.12 2.12 0 0 1 -4.25 0c0 -1.13 0.8 -2.36 2.12 -3.87z' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 5.62h5.67l2.83 4.25v8.26a2.36 2.36 0 0 1 -2.36 2.36h-6.61A2.36 2.36 0 0 1 6.33 18.14V9.87z'/><rect x='9.17' y='3.5' width='5.67' height='2.12' rx='0.94'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.17 5.62h5.67l2.83 4.25v8.26a2.36 2.36 0 0 1 -2.36 2.36h-6.61A2.36 2.36 0 0 1 6.33 18.14V9.87z'/><rect x='9.17' y='3.5' width='5.67' height='2.12' rx='0.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 5.62h5.67l2.83 4.25v8.26a2.36 2.36 0 0 1 -2.36 2.36h-6.61A2.36 2.36 0 0 1 6.33 18.14V9.87z'/><rect x='9.17' y='3.5' width='5.67' height='2.12' rx='0.94'/><path d='M6.33 9.87h11.33'/><path d='M12 12.23c1.32 1.51 2.12 2.74 2.12 3.87a2.12 2.12 0 0 1 -4.25 0c0 -1.13 0.8 -2.36 2.12 -3.87z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
