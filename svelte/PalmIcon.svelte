<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8Q5.97 5.39 3 11.25Q7.67 10.1 12 8z'/><path d='M12 8Q18.03 5.39 21 11.25Q16.33 10.1 12 8z'/><path d='M12 8Q10.6 2.57 5 2.75Q8.8 4.97 12 8z'/><path d='M12 8Q13.4 2.57 19 2.75Q15.2 4.97 12 8z'/><path d='M11 9h2c.6 4 .4 8-.6 11.5h-3c1.1-3.5 1.6-7.5 1.6-11.5z'/><path d='M6.5 20.5h10'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8Q5.97 5.39 3 11.25Q7.67 10.1 12 8z'/><path d='M12 8Q18.03 5.39 21 11.25Q16.33 10.1 12 8z'/><path d='M12 8Q10.6 2.57 5 2.75Q8.8 4.97 12 8z'/><path d='M12 8Q13.4 2.57 19 2.75Q15.2 4.97 12 8z'/><path d='M11 9h2c.6 4 .4 8-.6 11.5h-3c1.1-3.5 1.6-7.5 1.6-11.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 20.5h10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 8Q5.97 5.39 3 11.25Q7.67 10.1 12 8z'/><path d='M12 8Q18.03 5.39 21 11.25Q16.33 10.1 12 8z'/><path d='M12 8Q10.6 2.57 5 2.75Q8.8 4.97 12 8z'/><path d='M12 8Q13.4 2.57 19 2.75Q15.2 4.97 12 8z'/><path d='M11 9h2c.6 4 .4 8-.6 11.5h-3c1.1-3.5 1.6-7.5 1.6-11.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8Q5.97 5.39 3 11.25Q7.67 10.1 12 8z'/><path d='M12 8Q18.03 5.39 21 11.25Q16.33 10.1 12 8z'/><path d='M12 8Q10.6 2.57 5 2.75Q8.8 4.97 12 8z'/><path d='M12 8Q13.4 2.57 19 2.75Q15.2 4.97 12 8z'/><path d='M11 9h2c.6 4 .4 8-.6 11.5h-3c1.1-3.5 1.6-7.5 1.6-11.5z'/><path d='M6.5 20.5h10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
