<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.33c-4.93 0 -8.13 -2.96 -8.13 -8.13 4.93 0 8.13 2.96 8.13 8.13z'/><path d='M12 11.14c0 -4.68 2.96 -7.64 8.13 -7.64 0 4.68 -2.96 7.64 -8.13 7.64z'/><path d='M12 20.5V11.14'/><path d='M12 15.33 7.81 11.14M12 11.14l4.19 -3.94'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 15.33c-4.93 0 -8.13 -2.96 -8.13 -8.13 4.93 0 8.13 2.96 8.13 8.13z'/><path d='M12 11.14c0 -4.68 2.96 -7.64 8.13 -7.64 0 4.68 -2.96 7.64 -8.13 7.64z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.01 14.34 7.81 11.14M12.99 10.16l3.2 -2.96' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.33c-4.93 0 -8.13 -2.96 -8.13 -8.13 4.93 0 8.13 2.96 8.13 8.13z'/><path d='M12 11.14c0 -4.68 2.96 -7.64 8.13 -7.64 0 4.68 -2.96 7.64 -8.13 7.64z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5V14.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 15.33c-4.93 0 -8.13 -2.96 -8.13 -8.13 4.93 0 8.13 2.96 8.13 8.13z'/><path d='M12 11.14c0 -4.68 2.96 -7.64 8.13 -7.64 0 4.68 -2.96 7.64 -8.13 7.64z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.33c-4.93 0 -8.13 -2.96 -8.13 -8.13 4.93 0 8.13 2.96 8.13 8.13z'/><path d='M12 11.14c0 -4.68 2.96 -7.64 8.13 -7.64 0 4.68 -2.96 7.64 -8.13 7.64z'/><path d='M12 20.5V11.14'/><path d='M12 15.33 7.81 11.14M12 11.14l4.19 -3.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
