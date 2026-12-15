<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.55 3.88L16.9 9.87Q17.56 10.77 17.12 11.79L15.84 14.79Q15.48 15.64 14.55 15.64L9.45 15.64Q8.52 15.64 8.16 14.79L6.88 11.79Q6.44 10.77 7.1 9.87L11.45 3.88Q12 3.13 12.55 3.88z'/><path d='M12 3.82v5.33'/><circle cx='12' cy='10.77' r='1.39'/><rect x='8.29' y='17.72' width='7.41' height='2.78' rx='1.39'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.36v5.56' stroke-width='1.6'/><circle cx='12' cy='10.77' r='1.39' fill='black' stroke-width='1.4'/><path d='M2.73 16.8h18.53' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.55 3.88L16.9 9.87Q17.56 10.77 17.12 11.79L15.84 14.79Q15.48 15.64 14.55 15.64L9.45 15.64Q8.52 15.64 8.16 14.79L6.88 11.79Q6.44 10.77 7.1 9.87L11.45 3.88Q12 3.13 12.55 3.88z'/><rect x='8.29' y='17.72' width='7.41' height='2.78' rx='1.39'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12.55 3.88L16.9 9.87Q17.56 10.77 17.12 11.79L15.84 14.79Q15.48 15.64 14.55 15.64L9.45 15.64Q8.52 15.64 8.16 14.79L6.88 11.79Q6.44 10.77 7.1 9.87L11.45 3.88Q12 3.13 12.55 3.88z'/><rect x='8.29' y='17.72' width='7.41' height='2.78' rx='1.39'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.55 3.88L16.9 9.87Q17.56 10.77 17.12 11.79L15.84 14.79Q15.48 15.64 14.55 15.64L9.45 15.64Q8.52 15.64 8.16 14.79L6.88 11.79Q6.44 10.77 7.1 9.87L11.45 3.88Q12 3.13 12.55 3.88z'/><path d='M12 3.82v5.33'/><circle cx='12' cy='10.77' r='1.39'/><rect x='8.29' y='17.72' width='7.41' height='2.78' rx='1.39'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
