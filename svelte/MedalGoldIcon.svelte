<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.73 3.5h10.54l-3.11 6.46h-4.31z'/><circle cx='12' cy='14.99' r='5.51'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 12.5 12.65 14.1 14.37 14.23 13.04 15.34 13.47 17 12 16.09 10.53 17 10.96 15.34 9.63 14.23 11.35 14.1z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.73 3.5h10.54l-3.11 6.46h-4.31z'/><circle cx='12' cy='14.99' r='5.51'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.98v4.31' stroke-width='1.5'/><path d='M9.13 9.97h5.75' stroke-width='1.5'/><path d='M12 12.5 12.65 14.1 14.37 14.23 13.04 15.34 13.47 17 12 16.09 10.53 17 10.96 15.34 9.63 14.23 11.35 14.1z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.73 3.5h10.54l-3.11 6.46h-4.31z'/><circle cx='12' cy='14.99' r='5.51'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.73 3.5h10.54l-3.11 6.46h-4.31z'/><circle cx='12' cy='14.99' r='5.51'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.73 3.5h10.54l-3.11 6.46h-4.31z'/><circle cx='12' cy='14.99' r='5.51'/><path d='M12 12.5 12.65 14.1 14.37 14.23 13.04 15.34 13.47 17 12 16.09 10.53 17 10.96 15.34 9.63 14.23 11.35 14.1z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
