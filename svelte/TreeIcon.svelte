<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a4.96 4.96 0 0 1 4.86 4.06A4.16 4.16 0 0 1 15.78 15.54H8.22a4.16 4.16 0 0 1 -1.09 -7.98A4.96 4.96 0 0 1 12 3.5z'/><path d='M12 20.5v-8.74M12 13.89l2.13 -2.13'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5a4.96 4.96 0 0 1 4.86 4.06A4.16 4.16 0 0 1 15.78 15.54H8.22a4.16 4.16 0 0 1 -1.09 -7.98A4.96 4.96 0 0 1 12 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.54v-3.78M12 13.89l2.13 -2.13' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a4.96 4.96 0 0 1 4.86 4.06A4.16 4.16 0 0 1 15.78 15.54H8.22a4.16 4.16 0 0 1 -1.09 -7.98A4.96 4.96 0 0 1 12 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5v-4.96'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5a4.96 4.96 0 0 1 4.86 4.06A4.16 4.16 0 0 1 15.78 15.54H8.22a4.16 4.16 0 0 1 -1.09 -7.98A4.96 4.96 0 0 1 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a4.96 4.96 0 0 1 4.86 4.06A4.16 4.16 0 0 1 15.78 15.54H8.22a4.16 4.16 0 0 1 -1.09 -7.98A4.96 4.96 0 0 1 12 3.5z'/><path d='M12 20.5v-8.74M12 13.89l2.13 -2.13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
