<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.55L10.87 16.42L6.11 14.84L10.87 13.93L5.66 12.34L10.87 11.44L6.34 9.85L10.87 8.94L7.47 7.36L10.87 6.68L9.05 5.09L12 3.51L14.95 5.09L13.13 6.68L16.53 7.36L13.13 8.94L17.66 9.85L13.13 11.44L18.34 12.34L13.13 13.93L17.89 14.84L13.13 16.42z'/><path d='M12 20.5V7.36'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.55V7.36' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.55L10.87 16.42L6.11 14.84L10.87 13.93L5.66 12.34L10.87 11.44L6.34 9.85L10.87 8.94L7.47 7.36L10.87 6.68L9.05 5.09L12 3.51L14.95 5.09L13.13 6.68L16.53 7.36L13.13 8.94L17.66 9.85L13.13 11.44L18.34 12.34L13.13 13.93L17.89 14.84L13.13 16.42z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.55v2.95'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 17.55L10.87 16.42L6.11 14.84L10.87 13.93L5.66 12.34L10.87 11.44L6.34 9.85L10.87 8.94L7.47 7.36L10.87 6.68L9.05 5.09L12 3.51L14.95 5.09L13.13 6.68L16.53 7.36L13.13 8.94L17.66 9.85L13.13 11.44L18.34 12.34L13.13 13.93L17.89 14.84L13.13 16.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 17.55L10.87 16.42L6.11 14.84L10.87 13.93L5.66 12.34L10.87 11.44L6.34 9.85L10.87 8.94L7.47 7.36L10.87 6.68L9.05 5.09L12 3.51L14.95 5.09L13.13 6.68L16.53 7.36L13.13 8.94L17.66 9.85L13.13 11.44L18.34 12.34L13.13 13.93L17.89 14.84L13.13 16.42z'/><path d='M12 20.5V7.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
