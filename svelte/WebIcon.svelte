<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5Q14.58 7.54 19.36 7.75Q17.15 12 19.36 16.25Q14.58 16.46 12 20.5Q9.42 16.46 4.64 16.25Q6.85 12 4.64 7.75Q9.42 7.54 12 3.5z'/><path d='M12 7.3Q13.42 9.53 16.07 9.66Q14.85 12 16.07 14.34Q13.42 14.47 12 16.7Q10.58 14.47 7.93 14.34Q9.15 12 7.93 9.66Q10.58 9.53 12 7.3z'/><path d='M12 12L12 3.5M12 12L19.36 7.75M12 12L19.36 16.25M12 12L12 20.5M12 12L4.64 16.25M12 12L4.64 7.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.3Q13.42 9.53 16.07 9.66Q14.85 12 16.07 14.34Q13.42 14.47 12 16.7Q10.58 14.47 7.93 14.34Q9.15 12 7.93 9.66Q10.58 9.53 12 7.3z' stroke-width='1.4'/><path d='M12 12L12 3.5M12 12L19.36 7.75M12 12L19.36 16.25M12 12L12 20.5M12 12L4.64 16.25M12 12L4.64 7.75' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5Q14.58 7.54 19.36 7.75Q17.15 12 19.36 16.25Q14.58 16.46 12 20.5Q9.42 16.46 4.64 16.25Q6.85 12 4.64 7.75Q9.42 7.54 12 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5Q14.58 7.54 19.36 7.75Q17.15 12 19.36 16.25Q14.58 16.46 12 20.5Q9.42 16.46 4.64 16.25Q6.85 12 4.64 7.75Q9.42 7.54 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5Q14.58 7.54 19.36 7.75Q17.15 12 19.36 16.25Q14.58 16.46 12 20.5Q9.42 16.46 4.64 16.25Q6.85 12 4.64 7.75Q9.42 7.54 12 3.5z'/><path d='M12 7.3Q13.42 9.53 16.07 9.66Q14.85 12 16.07 14.34Q13.42 14.47 12 16.7Q10.58 14.47 7.93 14.34Q9.15 12 7.93 9.66Q10.58 9.53 12 7.3z'/><path d='M12 12L12 3.5M12 12L19.36 7.75M12 12L19.36 16.25M12 12L12 20.5M12 12L4.64 16.25M12 12L4.64 7.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
