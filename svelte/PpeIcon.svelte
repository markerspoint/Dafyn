<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.79 4.25h1.77L12 10.01l2.44 -5.76h1.77c0.22 2.66 1.2 4.43 2.88 5.54v7.97a1.99 1.99 0 0 1 -1.99 1.99H6.91A1.99 1.99 0 0 1 4.91 17.76v-7.97c1.68 -1.11 2.66 -2.88 2.88 -5.54z'/><path d='M12 10.01v9.74'/><path d='M4.91 14.66h14.17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.79 4.25h1.77L12 10.01l2.44 -5.76h1.77c0.22 2.66 1.2 4.43 2.88 5.54v7.97a1.99 1.99 0 0 1 -1.99 1.99H6.91A1.99 1.99 0 0 1 4.91 17.76v-7.97c1.68 -1.11 2.66 -2.88 2.88 -5.54z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.01v9.74' stroke-width='1.5'/><path d='M4.91 14.66h14.17' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.79 4.25h1.77L12 10.01l2.44 -5.76h1.77c0.22 2.66 1.2 4.43 2.88 5.54v7.97a1.99 1.99 0 0 1 -1.99 1.99H6.91A1.99 1.99 0 0 1 4.91 17.76v-7.97c1.68 -1.11 2.66 -2.88 2.88 -5.54z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.79 4.25h1.77L12 10.01l2.44 -5.76h1.77c0.22 2.66 1.2 4.43 2.88 5.54v7.97a1.99 1.99 0 0 1 -1.99 1.99H6.91A1.99 1.99 0 0 1 4.91 17.76v-7.97c1.68 -1.11 2.66 -2.88 2.88 -5.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.79 4.25h1.77L12 10.01l2.44 -5.76h1.77c0.22 2.66 1.2 4.43 2.88 5.54v7.97a1.99 1.99 0 0 1 -1.99 1.99H6.91A1.99 1.99 0 0 1 4.91 17.76v-7.97c1.68 -1.11 2.66 -2.88 2.88 -5.54z'/><path d='M12 10.01v9.74'/><path d='M4.91 14.66h14.17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
