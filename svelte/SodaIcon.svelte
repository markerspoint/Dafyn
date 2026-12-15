<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 5.8h12.86l-1.38 13.09a1.84 1.84 0 0 1 -1.84 1.61h-6.43a1.84 1.84 0 0 1 -1.84 -1.61z'/><path d='M13.38 5.8 14.99 3.5h2.76'/><path d='M6.12 10.39h11.76'/><circle cx='10.16' cy='14.53' r='0.55' fill='currentColor' stroke='none'/><circle cx='13.38' cy='16.6' r='0.55' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.65 10.39h14.7' stroke-width='1.6'/><circle cx='10.16' cy='14.53' r='1.1' fill='black' stroke='none'/><circle cx='13.38' cy='16.6' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 5.8h12.86l-1.38 13.09a1.84 1.84 0 0 1 -1.84 1.61h-6.43a1.84 1.84 0 0 1 -1.84 -1.61z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.38 5.8 14.99 3.5h2.76'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.57 5.8h12.86l-1.38 13.09a1.84 1.84 0 0 1 -1.84 1.61h-6.43a1.84 1.84 0 0 1 -1.84 -1.61z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 5.8h12.86l-1.38 13.09a1.84 1.84 0 0 1 -1.84 1.61h-6.43a1.84 1.84 0 0 1 -1.84 -1.61z'/><path d='M13.38 5.8 14.99 3.5h2.76'/><path d='M6.12 10.39h11.76'/><circle cx='10.16' cy='14.53' r='0.55' fill='currentColor' stroke='none'/><circle cx='13.38' cy='16.6' r='0.55' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
