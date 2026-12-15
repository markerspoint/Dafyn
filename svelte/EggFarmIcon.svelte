<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47h17c-0.47 4.01 -4.01 7.08 -8.5 7.08S3.97 16.49 3.5 12.47z'/><path d='M4.92 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S11.06 8.22 11.06 12.47'/><path d='M12.94 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S19.08 8.22 19.08 12.47'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 12.47h17c-0.47 4.01 -4.01 7.08 -8.5 7.08S3.97 16.49 3.5 12.47z'/><path d='M4.92 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S11.06 8.22 11.06 12.47z'/><path d='M12.94 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S19.08 8.22 19.08 12.47z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.97 11.44h16.06' stroke-width='1.4'/><path d='M12 3.97v7.56' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47h17c-0.47 4.01 -4.01 7.08 -8.5 7.08S3.97 16.49 3.5 12.47z'/><path d='M4.92 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S11.06 8.22 11.06 12.47z'/><path d='M12.94 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S19.08 8.22 19.08 12.47z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12.47h17c-0.47 4.01 -4.01 7.08 -8.5 7.08S3.97 16.49 3.5 12.47z'/><path d='M4.92 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S11.06 8.22 11.06 12.47z'/><path d='M12.94 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S19.08 8.22 19.08 12.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.47h17c-0.47 4.01 -4.01 7.08 -8.5 7.08S3.97 16.49 3.5 12.47z'/><path d='M4.92 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S11.06 8.22 11.06 12.47'/><path d='M12.94 12.47c0 -4.25 1.42 -8.03 3.07 -8.03S19.08 8.22 19.08 12.47'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
