<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5C11.45 20.5 10.95 20.23 10.62 19.76C7.77 15.82 5.57 12.79 5.57 9.93A6.43 6.43 0 0 1 18.43 9.93C18.43 12.79 16.23 15.82 13.38 19.76C13.05 20.23 12.55 20.5 12 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 6.55v5.81M9.58 9.93 12 12.35l2.42 -2.42'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5C11.45 20.5 10.95 20.23 10.62 19.76C7.77 15.82 5.57 12.79 5.57 9.93A6.43 6.43 0 0 1 18.43 9.93C18.43 12.79 16.23 15.82 13.38 19.76C13.05 20.23 12.55 20.5 12 20.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.55v5.81M9.58 9.93 12 12.35l2.42 -2.42' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5C11.45 20.5 10.95 20.23 10.62 19.76C7.77 15.82 5.57 12.79 5.57 9.93A6.43 6.43 0 0 1 18.43 9.93C18.43 12.79 16.23 15.82 13.38 19.76C13.05 20.23 12.55 20.5 12 20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5C11.45 20.5 10.95 20.23 10.62 19.76C7.77 15.82 5.57 12.79 5.57 9.93A6.43 6.43 0 0 1 18.43 9.93C18.43 12.79 16.23 15.82 13.38 19.76C13.05 20.23 12.55 20.5 12 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5C11.45 20.5 10.95 20.23 10.62 19.76C7.77 15.82 5.57 12.79 5.57 9.93A6.43 6.43 0 0 1 18.43 9.93C18.43 12.79 16.23 15.82 13.38 19.76C13.05 20.23 12.55 20.5 12 20.5z'/><path d='M12 6.55v5.81M9.58 9.93 12 12.35l2.42 -2.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
