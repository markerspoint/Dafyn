<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.25 20.5c0 -5 -0.71 -8.81 -2.38 -11.67L16.48 4.2a0.76 0.76 0 0 0 -1.38 -0.38L13.53 6.44C10.43 7.39 7.57 10.01 5.19 13.35a2.38 2.38 0 0 0 0.71 3.43l0.86 0.52a2.38 2.38 0 0 0 2.67 -0.14l2.19 -1.67C12.34 16.92 12.58 18.59 12.58 20.5z'/><path d='M14.24 12.16 17.34 10.49M12.81 15.97l5.96 -1.91M9.96 9.78l2.38 1.91'/><path d='M13.05 9.54v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.24 12.16 17.34 10.49M12.81 15.97l5.96 -1.91M9.96 9.78l2.38 1.91'/><path d='M13.05 9.54v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.25 20.5c0 -5 -0.71 -8.81 -2.38 -11.67L16.48 4.2a0.76 0.76 0 0 0 -1.38 -0.38L13.53 6.44C10.43 7.39 7.57 10.01 5.19 13.35a2.38 2.38 0 0 0 0.71 3.43l0.86 0.52a2.38 2.38 0 0 0 2.67 -0.14l2.19 -1.67C12.34 16.92 12.58 18.59 12.58 20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.25 20.5c0 -5 -0.71 -8.81 -2.38 -11.67L16.48 4.2a0.76 0.76 0 0 0 -1.38 -0.38L13.53 6.44C10.43 7.39 7.57 10.01 5.19 13.35a2.38 2.38 0 0 0 0.71 3.43l0.86 0.52a2.38 2.38 0 0 0 2.67 -0.14l2.19 -1.67C12.34 16.92 12.58 18.59 12.58 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.25 20.5c0 -5 -0.71 -8.81 -2.38 -11.67L16.48 4.2a0.76 0.76 0 0 0 -1.38 -0.38L13.53 6.44C10.43 7.39 7.57 10.01 5.19 13.35a2.38 2.38 0 0 0 0.71 3.43l0.86 0.52a2.38 2.38 0 0 0 2.67 -0.14l2.19 -1.67C12.34 16.92 12.58 18.59 12.58 20.5z'/><path d='M14.24 12.16 17.34 10.49M12.81 15.97l5.96 -1.91M9.96 9.78l2.38 1.91'/><path d='M13.05 9.54v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
