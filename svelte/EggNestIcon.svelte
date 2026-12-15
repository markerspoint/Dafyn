<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.65c0 4.25 3.78 7.32 8.5 7.32s8.5 -3.07 8.5 -7.32'/><path d='M3.5 11.65a8.5 2.36 0 0 0 17 0'/><path d='M5.86 12.12C5.86 7.87 7.04 5.51 8.84 5.51s2.97 2.36 2.97 6.61'/><path d='M12.19 12.12c0 -4.49 1.18 -7.08 2.97 -7.08s2.97 2.6 2.97 7.08'/><path d='M8.22 15.66l1.65 1.65M12 15.43l1.89 1.89'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.65a8.5 2.36 0 0 0 17 0' stroke-width='1.6'/><path d='M8.22 15.66l1.65 1.65M12 15.43l1.89 1.89' stroke-width='1.6'/><path d='M12 12.12V8.11' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.65c0 4.25 3.78 7.32 8.5 7.32s8.5 -3.07 8.5 -7.32z'/><path d='M5.86 12.12C5.86 7.87 7.04 5.51 8.84 5.51s2.97 2.36 2.97 6.61z'/><path d='M12.19 12.12c0 -4.49 1.18 -7.08 2.97 -7.08s2.97 2.6 2.97 7.08z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.65c0 4.25 3.78 7.32 8.5 7.32s8.5 -3.07 8.5 -7.32z'/><path d='M5.86 12.12C5.86 7.87 7.04 5.51 8.84 5.51s2.97 2.36 2.97 6.61z'/><path d='M12.19 12.12c0 -4.49 1.18 -7.08 2.97 -7.08s2.97 2.6 2.97 7.08z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.65c0 4.25 3.78 7.32 8.5 7.32s8.5 -3.07 8.5 -7.32'/><path d='M3.5 11.65a8.5 2.36 0 0 0 17 0'/><path d='M5.86 12.12C5.86 7.87 7.04 5.51 8.84 5.51s2.97 2.36 2.97 6.61'/><path d='M12.19 12.12c0 -4.49 1.18 -7.08 2.97 -7.08s2.97 2.6 2.97 7.08'/><path d='M8.22 15.66l1.65 1.65M12 15.43l1.89 1.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
