<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.08 17.1v-1.46c0 -0.97 -0.49 -1.7 -1.22 -2.19a5.83 5.83 0 1 1 8.26 0C15.4 13.94 14.92 14.67 14.92 15.64V17.1z'/><path d='M9.81 20.5h4.38'/><path d='M10.3 12.73 12 14.43l1.7 -1.7M12 14.43V17.1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.08 17.1v-1.46c0 -0.97 -0.49 -1.7 -1.22 -2.19a5.83 5.83 0 1 1 8.26 0C15.4 13.94 14.92 14.67 14.92 15.64V17.1z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 12.73 12 14.43l1.7 -1.7M12 14.43V17.1' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.08 17.1v-1.46c0 -0.97 -0.49 -1.7 -1.22 -2.19a5.83 5.83 0 1 1 8.26 0C15.4 13.94 14.92 14.67 14.92 15.64V17.1z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.81 20.5h4.38'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.08 17.1v-1.46c0 -0.97 -0.49 -1.7 -1.22 -2.19a5.83 5.83 0 1 1 8.26 0C15.4 13.94 14.92 14.67 14.92 15.64V17.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.08 17.1v-1.46c0 -0.97 -0.49 -1.7 -1.22 -2.19a5.83 5.83 0 1 1 8.26 0C15.4 13.94 14.92 14.67 14.92 15.64V17.1z'/><path d='M9.81 20.5h4.38'/><path d='M10.3 12.73 12 14.43l1.7 -1.7M12 14.43V17.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
