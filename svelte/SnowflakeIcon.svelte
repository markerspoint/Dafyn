<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v17M4.64 7.75l14.73 8.5M4.64 16.25l14.73 -8.5'/><path d='M12 6.86l-1.42 -1.42M12 6.86l1.42 -1.42M16.46 9.42l0.52 -1.94M16.46 9.42l1.94 0.52M16.46 14.58l1.94 -0.52M16.46 14.58l0.52 1.94M12 17.14l1.42 1.42M12 17.14l-1.42 1.42M7.54 14.58l-0.52 1.94M7.54 14.58l-1.94 -0.52M7.54 9.42l-1.94 0.52M7.54 9.42l-0.52 -1.94'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='0.98' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.87l2.71 1.57v3.13L12 15.13l-2.71 -1.57v-3.13z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v17M4.64 7.75l14.73 8.5M4.64 16.25l14.73 -8.5'/><path d='M12 6.86l-1.42 -1.42M12 6.86l1.42 -1.42M16.46 9.42l0.52 -1.94M16.46 9.42l1.94 0.52M16.46 14.58l1.94 -0.52M16.46 14.58l0.52 1.94M12 17.14l1.42 1.42M12 17.14l-1.42 1.42M7.54 14.58l-0.52 1.94M7.54 14.58l-1.94 -0.52M7.54 9.42l-1.94 0.52M7.54 9.42l-0.52 -1.94'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8.87l2.71 1.57v3.13L12 15.13l-2.71 -1.57v-3.13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v17M4.64 7.75l14.73 8.5M4.64 16.25l14.73 -8.5'/><path d='M12 6.86l-1.42 -1.42M12 6.86l1.42 -1.42M16.46 9.42l0.52 -1.94M16.46 9.42l1.94 0.52M16.46 14.58l1.94 -0.52M16.46 14.58l0.52 1.94M12 17.14l1.42 1.42M12 17.14l-1.42 1.42M7.54 14.58l-0.52 1.94M7.54 14.58l-1.94 -0.52M7.54 9.42l-1.94 0.52M7.54 9.42l-0.52 -1.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
