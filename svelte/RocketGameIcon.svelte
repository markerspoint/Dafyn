<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.59 1.88 3.8 4.7 3.8 7.83V16.03h-7.61v-4.7c0 -3.13 1.21 -5.95 3.8 -7.83z'/><path d='M8.2 12.22 5.74 14.46V17.37l2.46 -1.57zM15.8 12.22 18.26 14.46V17.37l-2.46 -1.57z'/><path d='M10.43 17.59h3.13L12 20.5z'/><circle cx='12' cy='9.54' r='1.57'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.2 12v4.03M15.8 12v4.03' stroke-width='1.4'/><circle cx='12' cy='9.54' r='1.57'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.59 1.88 3.8 4.7 3.8 7.83V16.03h-7.61v-4.7c0 -3.13 1.21 -5.95 3.8 -7.83z'/><path d='M8.2 12.22 5.74 14.46V17.37l2.46 -1.57zM15.8 12.22 18.26 14.46V17.37l-2.46 -1.57z'/><path d='M10.43 17.59h3.13L12 20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c2.59 1.88 3.8 4.7 3.8 7.83V16.03h-7.61v-4.7c0 -3.13 1.21 -5.95 3.8 -7.83z'/><path d='M8.2 12.22 5.74 14.46V17.37l2.46 -1.57zM15.8 12.22 18.26 14.46V17.37l-2.46 -1.57z'/><path d='M10.43 17.59h3.13L12 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c2.59 1.88 3.8 4.7 3.8 7.83V16.03h-7.61v-4.7c0 -3.13 1.21 -5.95 3.8 -7.83z'/><path d='M8.2 12.22 5.74 14.46V17.37l2.46 -1.57zM15.8 12.22 18.26 14.46V17.37l-2.46 -1.57z'/><path d='M10.43 17.59h3.13L12 20.5z'/><circle cx='12' cy='9.54' r='1.57'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
