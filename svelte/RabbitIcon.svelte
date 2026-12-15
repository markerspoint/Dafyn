<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 12.04V4.94a1.44 1.44 0 0 1 2.87 0v5.69M16.55 12.04V4.94a1.44 1.44 0 0 0 -2.87 0v5.69'/><ellipse cx='12' cy='15.47' rx='6.23' ry='5.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.28 17.63h1.44'/><path d='M9.61 14.51v0.48M14.39 14.51v0.48'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.45 12.04V4.94a1.44 1.44 0 0 1 2.87 0v5.69z'/><path d='M16.55 12.04V4.94a1.44 1.44 0 0 0 -2.87 0v5.69z'/><ellipse cx='12' cy='15.47' rx='6.23' ry='5.03'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.28 17.63h1.44'/><path d='M9.61 14.51v0.48M14.39 14.51v0.48'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 12.04V4.94a1.44 1.44 0 0 1 2.87 0v5.69z'/><path d='M16.55 12.04V4.94a1.44 1.44 0 0 0 -2.87 0v5.69z'/><ellipse cx='12' cy='15.47' rx='6.23' ry='5.03'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.45 12.04V4.94a1.44 1.44 0 0 1 2.87 0v5.69z'/><path d='M16.55 12.04V4.94a1.44 1.44 0 0 0 -2.87 0v5.69z'/><ellipse cx='12' cy='15.47' rx='6.23' ry='5.03'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 12.04V4.94a1.44 1.44 0 0 1 2.87 0v5.69M16.55 12.04V4.94a1.44 1.44 0 0 0 -2.87 0v5.69'/><ellipse cx='12' cy='15.47' rx='6.23' ry='5.03'/><path d='M11.28 17.63h1.44'/><path d='M9.61 14.51v0.48M14.39 14.51v0.48'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
