<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/><path d='M4.43 4.43l15.15 15.15'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.43 4.43l15.15 15.15' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.43 4.43l15.15 15.15'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.71 3.9L5.85 12.53Q5.14 13.42 6.27 13.42L10.72 13.42Q11.29 13.42 11.22 13.99L10.49 19.87Q10.34 20.99 11.06 20.11L18.14 11.46Q18.86 10.58 17.73 10.58L13.28 10.58Q12.71 10.58 12.77 10.01L13.32 4.13Q13.42 3.01 12.71 3.9z'/><path d='M4.43 4.43l15.15 15.15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
