<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.33 5.76A2.71 2.71 0 0 1 14.67 5.76A2.71 2.71 0 0 1 16.32 10.85A2.71 2.71 0 0 1 12 13.99A2.71 2.71 0 0 1 7.68 10.85A2.71 2.71 0 0 1 9.33 5.76z'/><circle cx='12' cy='9.44' r='1.58'/><path d='M12 15.08V20.5'/><path d='M12 18.69c0 -2.03 1.58 -3.38 4.06 -3.38 0 2.03 -1.58 3.38 -4.06 3.38z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.44' r='1.58' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.33 5.76A2.71 2.71 0 0 1 14.67 5.76A2.71 2.71 0 0 1 16.32 10.85A2.71 2.71 0 0 1 12 13.99A2.71 2.71 0 0 1 7.68 10.85A2.71 2.71 0 0 1 9.33 5.76z'/><path d='M12 18.69c0 -2.03 1.58 -3.38 4.06 -3.38 0 2.03 -1.58 3.38 -4.06 3.38z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.08V20.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.33 5.76A2.71 2.71 0 0 1 14.67 5.76A2.71 2.71 0 0 1 16.32 10.85A2.71 2.71 0 0 1 12 13.99A2.71 2.71 0 0 1 7.68 10.85A2.71 2.71 0 0 1 9.33 5.76z'/><path d='M12 18.69c0 -2.03 1.58 -3.38 4.06 -3.38 0 2.03 -1.58 3.38 -4.06 3.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.33 5.76A2.71 2.71 0 0 1 14.67 5.76A2.71 2.71 0 0 1 16.32 10.85A2.71 2.71 0 0 1 12 13.99A2.71 2.71 0 0 1 7.68 10.85A2.71 2.71 0 0 1 9.33 5.76z'/><circle cx='12' cy='9.44' r='1.58'/><path d='M12 15.08V20.5'/><path d='M12 18.69c0 -2.03 1.58 -3.38 4.06 -3.38 0 2.03 -1.58 3.38 -4.06 3.38z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
