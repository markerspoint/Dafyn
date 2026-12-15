<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.19 17.97a2.53 2.53 0 0 1 2.53 -2.53h10.57a2.53 2.53 0 0 1 2.53 2.53v0A2.53 2.53 0 0 1 17.28 20.5H6.72a2.53 2.53 0 0 1 -2.53 -2.53z'/><circle cx='12' cy='6.95' r='3.45'/><path d='M7.18 17.97h1.84' stroke-width='1.8'/><path d='M12 10.39v5.05'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.18 17.97h1.84' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.19 17.97a2.53 2.53 0 0 1 2.53 -2.53h10.57a2.53 2.53 0 0 1 2.53 2.53v0A2.53 2.53 0 0 1 17.28 20.5H6.72a2.53 2.53 0 0 1 -2.53 -2.53z'/><circle cx='12' cy='6.95' r='3.45'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.39v5.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.19 17.97a2.53 2.53 0 0 1 2.53 -2.53h10.57a2.53 2.53 0 0 1 2.53 2.53v0A2.53 2.53 0 0 1 17.28 20.5H6.72a2.53 2.53 0 0 1 -2.53 -2.53z'/><circle cx='12' cy='6.95' r='3.45'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.19 17.97a2.53 2.53 0 0 1 2.53 -2.53h10.57a2.53 2.53 0 0 1 2.53 2.53v0A2.53 2.53 0 0 1 17.28 20.5H6.72a2.53 2.53 0 0 1 -2.53 -2.53z'/><circle cx='12' cy='6.95' r='3.45'/><path d='M7.18 17.97h1.84' stroke-width='1.8'/><path d='M12 10.39v5.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
