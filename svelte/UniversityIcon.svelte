<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.25L3.5 14Q3.5 12 5.5 12L7.9 12Q8.5 12 8.5 11.4L8.5 8.85Q8.5 8.25 8.87 7.78L11.23 4.74Q12 3.75 12.77 4.74L15.13 7.78Q15.5 8.25 15.5 8.85L15.5 11.4Q15.5 12 16.1 12L18.5 12Q20.5 12 20.5 14L20.5 18.25Q20.5 20.5 18.25 20.5L5.75 20.5Q3.5 20.5 3.5 18.25z'/><circle cx='12' cy='10.5' r='1.5'/><path d='M10.5 20.5v-2.75a1.5 1.5 0 0 1 3 0v2.75'/><path d='M6.25 15.75h1M16.75 15.75h1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='10.5' r='1.5' fill='black'/><path d='M10.5 20.5v-2.75a1.5 1.5 0 0 1 3 0v2.75z' fill='black'/><path d='M6.25 15.75h1M16.75 15.75h1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.25L3.5 14Q3.5 12 5.5 12L7.9 12Q8.5 12 8.5 11.4L8.5 8.85Q8.5 8.25 8.87 7.78L11.23 4.74Q12 3.75 12.77 4.74L15.13 7.78Q15.5 8.25 15.5 8.85L15.5 11.4Q15.5 12 16.1 12L18.5 12Q20.5 12 20.5 14L20.5 18.25Q20.5 20.5 18.25 20.5L5.75 20.5Q3.5 20.5 3.5 18.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M3.5 18.25L3.5 14Q3.5 12 5.5 12L7.9 12Q8.5 12 8.5 11.4L8.5 8.85Q8.5 8.25 8.87 7.78L11.23 4.74Q12 3.75 12.77 4.74L15.13 7.78Q15.5 8.25 15.5 8.85L15.5 11.4Q15.5 12 16.1 12L18.5 12Q20.5 12 20.5 14L20.5 18.25Q20.5 20.5 18.25 20.5L5.75 20.5Q3.5 20.5 3.5 18.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.25L3.5 14Q3.5 12 5.5 12L7.9 12Q8.5 12 8.5 11.4L8.5 8.85Q8.5 8.25 8.87 7.78L11.23 4.74Q12 3.75 12.77 4.74L15.13 7.78Q15.5 8.25 15.5 8.85L15.5 11.4Q15.5 12 16.1 12L18.5 12Q20.5 12 20.5 14L20.5 18.25Q20.5 20.5 18.25 20.5L5.75 20.5Q3.5 20.5 3.5 18.25z'/><circle cx='12' cy='10.5' r='1.5'/><path d='M10.5 20.5v-2.75a1.5 1.5 0 0 1 3 0v2.75'/><path d='M6.25 15.75h1M16.75 15.75h1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
