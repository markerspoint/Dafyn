<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.73 14.03C4.02 11.55 3 8.59 3 5.5a2 2 0 0 1 2-2h2.2c.65 0 1.2.4 1.4 1l1.1 3.3c.2.6 0 1.25-.5 1.65L7.75 10.6A11.5 11.5 0 0 0 8.45 11.89'/><path d='M12.11 15.55A11.5 11.5 0 0 0 13.4 16.25l1.15-1.45c.4-.5 1.05-.7 1.65-.5l3.3 1.1c.6.2 1 .75 1 1.4V19a2 2 0 0 1-2 2C15.41 21 12.45 19.98 9.97 18.27'/><path d='M20.5 3.5 3.5 20.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 3.5 3.5 20.5' stroke-width='4.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.2 3.5c.65 0 1.2.4 1.4 1l1.1 3.3c.2.6 0 1.25-.5 1.65L7.75 10.6a11.5 11.5 0 0 0 5.65 5.65l1.15-1.45c.4-.5 1.05-.7 1.65-.5l3.3 1.1c.6.2 1 .75 1 1.4V19a2 2 0 0 1-2 2C10.25 21 3 13.75 3 5.5a2 2 0 0 1 2-2z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 3.5 3.5 20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.2 3.5c.65 0 1.2.4 1.4 1l1.1 3.3c.2.6 0 1.25-.5 1.65L7.75 10.6a11.5 11.5 0 0 0 5.65 5.65l1.15-1.45c.4-.5 1.05-.7 1.65-.5l3.3 1.1c.6.2 1 .75 1 1.4V19a2 2 0 0 1-2 2C10.25 21 3 13.75 3 5.5a2 2 0 0 1 2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.73 14.03C4.02 11.55 3 8.59 3 5.5a2 2 0 0 1 2-2h2.2c.65 0 1.2.4 1.4 1l1.1 3.3c.2.6 0 1.25-.5 1.65L7.75 10.6A11.5 11.5 0 0 0 8.45 11.89'/><path d='M12.11 15.55A11.5 11.5 0 0 0 13.4 16.25l1.15-1.45c.4-.5 1.05-.7 1.65-.5l3.3 1.1c.6.2 1 .75 1 1.4V19a2 2 0 0 1-2 2C15.41 21 12.45 19.98 9.97 18.27'/><path d='M20.5 3.5 3.5 20.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
