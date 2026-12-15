<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='6.75' width='15.5' height='12.76' rx='3.19'/><path d='M12 6.75c-1.28 -2.37 -3.88 -2.92 -3.88 -1.46S10.63 6.75 12 6.75zm0 0c1.28 -2.37 3.88 -2.92 3.88 -1.46S13.37 6.75 12 6.75z'/><path d='M12 6.75v12.76M4.25 12.67h15.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='6.75' width='15.5' height='12.76' rx='3.19'/><path d='M12 6.75c-1.28 -2.37 -3.88 -2.92 -3.88 -1.46S10.63 6.75 12 6.75zm0 0c1.28 -2.37 3.88 -2.92 3.88 -1.46S13.37 6.75 12 6.75z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.2v12.31M4.71 12.67h14.59'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='6.75' width='15.5' height='12.76' rx='3.19'/><path d='M12 6.75c-1.28 -2.37 -3.88 -2.92 -3.88 -1.46S10.63 6.75 12 6.75zm0 0c1.28 -2.37 3.88 -2.92 3.88 -1.46S13.37 6.75 12 6.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='6.75' width='15.5' height='12.76' rx='3.19'/><path d='M12 6.75c-1.28 -2.37 -3.88 -2.92 -3.88 -1.46S10.63 6.75 12 6.75zm0 0c1.28 -2.37 3.88 -2.92 3.88 -1.46S13.37 6.75 12 6.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='6.75' width='15.5' height='12.76' rx='3.19'/><path d='M12 6.75c-1.28 -2.37 -3.88 -2.92 -3.88 -1.46S10.63 6.75 12 6.75zm0 0c1.28 -2.37 3.88 -2.92 3.88 -1.46S13.37 6.75 12 6.75z'/><path d='M12 6.75v12.76M4.25 12.67h15.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
