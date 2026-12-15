<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.26 0 5.12 2.79 5.12 6.52v5.12c0 3.26 -2.1 5.36 -5.12 5.36s-5.12 -2.1 -5.12 -5.36v-5.12c0 -3.73 1.86 -6.52 5.12 -6.52z'/><ellipse cx='12' cy='14.91' rx='2.79' ry='3.73'/><path d='M11.3 10.02h1.4'/><path d='M10.37 7.7v0.01M13.63 7.7v0.01'/><path d='M6.88 11.65 4.55 15.38M17.12 11.65l2.33 3.73'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx='12' cy='14.91' rx='2.79' ry='3.73' fill='black'/><path d='M11.3 10.02h1.4'/><path d='M10.37 7.7v0.01M13.63 7.7v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.26 0 5.12 2.79 5.12 6.52v5.12c0 3.26 -2.1 5.36 -5.12 5.36s-5.12 -2.1 -5.12 -5.36v-5.12c0 -3.73 1.86 -6.52 5.12 -6.52z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.88 11.65 4.55 15.38M17.12 11.65l2.33 3.73'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c3.26 0 5.12 2.79 5.12 6.52v5.12c0 3.26 -2.1 5.36 -5.12 5.36s-5.12 -2.1 -5.12 -5.36v-5.12c0 -3.73 1.86 -6.52 5.12 -6.52z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c3.26 0 5.12 2.79 5.12 6.52v5.12c0 3.26 -2.1 5.36 -5.12 5.36s-5.12 -2.1 -5.12 -5.36v-5.12c0 -3.73 1.86 -6.52 5.12 -6.52z'/><ellipse cx='12' cy='14.91' rx='2.79' ry='3.73'/><path d='M11.3 10.02h1.4'/><path d='M10.37 7.7v0.01M13.63 7.7v0.01'/><path d='M6.88 11.65 4.55 15.38M17.12 11.65l2.33 3.73'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
