<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L13.67 7.97L18.01 5.99L16.03 10.33L20.5 12L16.03 13.67L18.01 18.01L13.67 16.03L12 20.5L10.33 16.03L5.99 18.01L7.97 13.67L3.5 12L7.97 10.33L5.99 5.99L10.33 7.97z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='12' cy='12' r='1.61'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5L13.67 7.97L18.01 5.99L16.03 10.33L20.5 12L16.03 13.67L18.01 18.01L13.67 16.03L12 20.5L10.33 16.03L5.99 18.01L7.97 13.67L3.5 12L7.97 10.33L5.99 5.99L10.33 7.97z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.61' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L13.67 7.97L18.01 5.99L16.03 10.33L20.5 12L16.03 13.67L18.01 18.01L13.67 16.03L12 20.5L10.33 16.03L5.99 18.01L7.97 13.67L3.5 12L7.97 10.33L5.99 5.99L10.33 7.97z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5L13.67 7.97L18.01 5.99L16.03 10.33L20.5 12L16.03 13.67L18.01 18.01L13.67 16.03L12 20.5L10.33 16.03L5.99 18.01L7.97 13.67L3.5 12L7.97 10.33L5.99 5.99L10.33 7.97z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5L13.67 7.97L18.01 5.99L16.03 10.33L20.5 12L16.03 13.67L18.01 18.01L13.67 16.03L12 20.5L10.33 16.03L5.99 18.01L7.97 13.67L3.5 12L7.97 10.33L5.99 5.99L10.33 7.97z'/><circle cx='12' cy='12' r='1.61'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
