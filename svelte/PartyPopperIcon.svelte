<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5L7.2 9.16A7.39 7.39 0 0 0 14.84 16.8z'/><path d='M5.38 14.83l3.79 3.79'/><path d='M12.13 6.7c0.74 -1.23 0.49 -2.46 -0.49 -3.2M17.3 12.86c1.23 -0.74 2.46 -0.49 3.2 0.49M15.33 8.92l3.7 -3.7'/><circle cx='20.01' cy='9.41' r='0.99' fill='currentColor' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 20.5L7.2 9.16A7.39 7.39 0 0 0 14.84 16.8z'/><circle cx='20.01' cy='9.41' r='0.99' stroke='none'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.97 15.47l2.56 2.56' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5L7.2 9.16A7.39 7.39 0 0 0 14.84 16.8z'/><circle cx='20.01' cy='9.41' r='0.99' fill='currentColor' stroke='none'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.13 6.7c0.74 -1.23 0.49 -2.46 -0.49 -3.2M17.3 12.86c1.23 -0.74 2.46 -0.49 3.2 0.49M15.33 8.92l3.7 -3.7'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.5L7.2 9.16A7.39 7.39 0 0 0 14.84 16.8z'/><circle cx='20.01' cy='9.41' r='0.99' fill='currentColor' stroke='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5L7.2 9.16A7.39 7.39 0 0 0 14.84 16.8z'/><path d='M5.38 14.83l3.79 3.79'/><path d='M12.13 6.7c0.74 -1.23 0.49 -2.46 -0.49 -3.2M17.3 12.86c1.23 -0.74 2.46 -0.49 3.2 0.49M15.33 8.92l3.7 -3.7'/><circle cx='20.01' cy='9.41' r='0.99' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
