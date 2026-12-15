<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.88' y='4.25' width='14.24' height='15.5' rx='3.35'/><path d='M4.88 8.65h14.24'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='7.81' y='11.16' width='8.38' height='5.45' rx='1.68'/><circle cx='8.65' cy='6.47' r='0.5' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><circle cx='11.37' cy='6.47' r='0.5' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.88' y='4.25' width='14.24' height='15.5' rx='3.35'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.46 8.65h15.08' stroke-width='1.5'/><rect x='7.81' y='11.16' width='8.38' height='5.45' rx='1.68' stroke-width='1.6'/><circle cx='8.65' cy='6.47' r='0.92' fill='black' stroke='none'/><circle cx='11.37' cy='6.47' r='0.92' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.88' y='4.25' width='14.24' height='15.5' rx='3.35'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.88' y='4.25' width='14.24' height='15.5' rx='3.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.88' y='4.25' width='14.24' height='15.5' rx='3.35'/><path d='M4.88 8.65h14.24'/><rect x='7.81' y='11.16' width='8.38' height='5.45' rx='1.68'/><circle cx='8.65' cy='6.47' r='0.5' fill='currentColor' stroke='none'/><circle cx='11.37' cy='6.47' r='0.5' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
