<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.89'/><path d='M6.63 14.4A2.18 2.18 0 1 1 6.35 10.36'/><path d='M17.65 10.36A2.18 2.18 0 1 1 17.37 14.4'/><path d='M12 10.47c-1.09 -1.31 -3.92 -1.09 -3.92 1.31 0 2.62 1.74 4.8 3.92 4.8s3.92 -2.18 3.92 -4.8c0 -2.4 -2.83 -2.62 -3.92 -1.31z'/><path d='M10.47 12.22v0.01M13.53 12.22v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 14.4A5.89 5.89 0 0 0 6.35 10.36' stroke-width='1.5'/><path d='M17.65 10.36A5.89 5.89 0 0 0 17.37 14.4' stroke-width='1.5'/><path d='M12 10.47c-1.09 -1.31 -3.92 -1.09 -3.92 1.31 0 2.62 1.74 4.8 3.92 4.8s3.92 -2.18 3.92 -4.8c0 -2.4 -2.83 -2.62 -3.92 -1.31z'/><path d='M10.47 12.22v0.01M13.53 12.22v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.89'/><circle cx='5.68' cy='12.44' r='2.18'/><circle cx='18.32' cy='12.44' r='2.18'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='5.89'/><circle cx='5.68' cy='12.44' r='2.18'/><circle cx='18.32' cy='12.44' r='2.18'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='5.89'/><path d='M6.63 14.4A2.18 2.18 0 1 1 6.35 10.36'/><path d='M17.65 10.36A2.18 2.18 0 1 1 17.37 14.4'/><path d='M12 10.47c-1.09 -1.31 -3.92 -1.09 -3.92 1.31 0 2.62 1.74 4.8 3.92 4.8s3.92 -2.18 3.92 -4.8c0 -2.4 -2.83 -2.62 -3.92 -1.31z'/><path d='M10.47 12.22v0.01M13.53 12.22v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
