<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.41 11.79V8.18A2.97 2.97 0 0 0 14.44 5.21H7.22A2.97 2.97 0 0 0 4.25 8.18v4.25a2.97 2.97 0 0 0 2.97 2.97h5.73'/><path d='M14.44 16.68h5.1M17.62 14.55 19.75 16.68l-2.12 2.12'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.43 8.61l3.4 2.34 3.4 -2.34'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='5.21' width='13.16' height='10.19' rx='2.97'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.43 8.61l3.4 2.34 3.4 -2.34'/><circle cx='17.41' cy='16.68' r='4.03' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='5.21' width='13.16' height='10.19' rx='2.97'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.44 16.68h5.1M17.62 14.55 19.75 16.68l-2.12 2.12'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='5.21' width='13.16' height='10.19' rx='2.97'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.41 11.79V8.18A2.97 2.97 0 0 0 14.44 5.21H7.22A2.97 2.97 0 0 0 4.25 8.18v4.25a2.97 2.97 0 0 0 2.97 2.97h5.73'/><path d='M7.43 8.61l3.4 2.34 3.4 -2.34'/><path d='M14.44 16.68h5.1M17.62 14.55 19.75 16.68l-2.12 2.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
