<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='8.05' cy='11.91' r='0.59' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='12.01' cy='11.91' r='0.59' style='fill:var(--dafyn-secondary,currentColor)'/><circle cx='15.97' cy='11.91' r='0.59' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.05' cy='11.91' r='1.24' fill='black' stroke='none'/><circle cx='12.01' cy='11.91' r='1.24' fill='black' stroke='none'/><circle cx='15.97' cy='11.91' r='1.24' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.01 3.5A8.42 8.42 0 1 1 8.06 19.35L4.18 20.5L4.57 15.86A8.42 8.42 0 0 1 12.01 3.5z'/><circle cx='8.05' cy='11.91' r='0.59' fill='currentColor'/><circle cx='12.01' cy='11.91' r='0.59' fill='currentColor'/><circle cx='15.97' cy='11.91' r='0.59' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
