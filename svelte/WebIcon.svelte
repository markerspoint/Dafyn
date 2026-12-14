<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5Q15.62 5.73 20.23 7.25Q19.24 12 20.23 16.75Q15.62 18.27 12 21.5Q8.38 18.27 3.77 16.75Q4.76 12 3.77 7.25Q8.38 5.73 12 2.5z'/><path d='M12 6.75Q13.96 8.61 16.55 9.38Q15.91 12 16.55 14.62Q13.96 15.39 12 17.25Q10.04 15.39 7.45 14.62Q8.09 12 7.45 9.38Q10.04 8.61 12 6.75z'/><path d='M12 12L12 2.5M12 12L20.23 7.25M12 12L20.23 16.75M12 12L12 21.5M12 12L3.77 16.75M12 12L3.77 7.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.75Q13.96 8.61 16.55 9.38Q15.91 12 16.55 14.62Q13.96 15.39 12 17.25Q10.04 15.39 7.45 14.62Q8.09 12 7.45 9.38Q10.04 8.61 12 6.75z' stroke-width='1.6'/><path d='M12 12L12 2.5M12 12L20.23 7.25M12 12L20.23 16.75M12 12L12 21.5M12 12L3.77 16.75M12 12L3.77 7.25' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5Q15.62 5.73 20.23 7.25Q19.24 12 20.23 16.75Q15.62 18.27 12 21.5Q8.38 18.27 3.77 16.75Q4.76 12 3.77 7.25Q8.38 5.73 12 2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M12 2.5Q15.62 5.73 20.23 7.25Q19.24 12 20.23 16.75Q15.62 18.27 12 21.5Q8.38 18.27 3.77 16.75Q4.76 12 3.77 7.25Q8.38 5.73 12 2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5Q15.62 5.73 20.23 7.25Q19.24 12 20.23 16.75Q15.62 18.27 12 21.5Q8.38 18.27 3.77 16.75Q4.76 12 3.77 7.25Q8.38 5.73 12 2.5z'/><path d='M12 6.75Q13.96 8.61 16.55 9.38Q15.91 12 16.55 14.62Q13.96 15.39 12 17.25Q10.04 15.39 7.45 14.62Q8.09 12 7.45 9.38Q10.04 8.61 12 6.75z'/><path d='M12 12L12 2.5M12 12L20.23 7.25M12 12L20.23 16.75M12 12L12 21.5M12 12L3.77 16.75M12 12L3.77 7.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
