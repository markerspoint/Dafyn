<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 16.03A3.58 3.58 0 0 1 5.96 9.54 5.59 5.59 0 0 1 18.04 9.54 3.58 3.58 0 0 1 15.58 16.03z'/><path d='M12 20.5V12.67M12 14.68l-2.01 -1.79M12 14.01l1.79 -1.57'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.42 16.03A3.58 3.58 0 0 1 5.96 9.54 5.59 5.59 0 0 1 18.04 9.54 3.58 3.58 0 0 1 15.58 16.03z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.03V12.67M12 14.68l-2.01 -1.79M12 14.01l1.79 -1.57' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 16.03A3.58 3.58 0 0 1 5.96 9.54 5.59 5.59 0 0 1 18.04 9.54 3.58 3.58 0 0 1 15.58 16.03z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.03v4.47'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.42 16.03A3.58 3.58 0 0 1 5.96 9.54 5.59 5.59 0 0 1 18.04 9.54 3.58 3.58 0 0 1 15.58 16.03z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.42 16.03A3.58 3.58 0 0 1 5.96 9.54 5.59 5.59 0 0 1 18.04 9.54 3.58 3.58 0 0 1 15.58 16.03z'/><path d='M12 20.5V12.67M12 14.68l-2.01 -1.79M12 14.01l1.79 -1.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
