<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.5C4 18.5 3.5 16 3.5 13.5Q3.5 10.5 3.44 10.72Q3.92 8.05 6.74 9.68Q4.32 7.5 6.71 6.22Q8.67 4.34 9.99 7.32Q9.31 4.13 12 4.5Q14.69 4.13 14.01 7.32Q15.33 4.34 17.29 6.22Q19.68 7.5 17.26 9.68Q20.08 8.05 20.56 10.72Q20.5 10.5 20.5 13.5C20.5 16 20 18.5 18.5 18.5z'/><path d='M12 18.5v-4M12 16l-2.25-2M12 15.25l2-1.75'/><path d='M3 21.25h18'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.5v-4M12 16l-2.25-2M12 15.25l2-1.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.5C4 18.5 3.5 16 3.5 13.5Q3.5 10.5 3.44 10.72Q3.92 8.05 6.74 9.68Q4.32 7.5 6.71 6.22Q8.67 4.34 9.99 7.32Q9.31 4.13 12 4.5Q14.69 4.13 14.01 7.32Q15.33 4.34 17.29 6.22Q19.68 7.5 17.26 9.68Q20.08 8.05 20.56 10.72Q20.5 10.5 20.5 13.5C20.5 16 20 18.5 18.5 18.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 21.25h18'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M5.5 18.5C4 18.5 3.5 16 3.5 13.5Q3.5 10.5 3.44 10.72Q3.92 8.05 6.74 9.68Q4.32 7.5 6.71 6.22Q8.67 4.34 9.99 7.32Q9.31 4.13 12 4.5Q14.69 4.13 14.01 7.32Q15.33 4.34 17.29 6.22Q19.68 7.5 17.26 9.68Q20.08 8.05 20.56 10.72Q20.5 10.5 20.5 13.5C20.5 16 20 18.5 18.5 18.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 18.5C4 18.5 3.5 16 3.5 13.5Q3.5 10.5 3.44 10.72Q3.92 8.05 6.74 9.68Q4.32 7.5 6.71 6.22Q8.67 4.34 9.99 7.32Q9.31 4.13 12 4.5Q14.69 4.13 14.01 7.32Q15.33 4.34 17.29 6.22Q19.68 7.5 17.26 9.68Q20.08 8.05 20.56 10.72Q20.5 10.5 20.5 13.5C20.5 16 20 18.5 18.5 18.5z'/><path d='M12 18.5v-4M12 16l-2.25-2M12 15.25l2-1.75'/><path d='M3 21.25h18'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
