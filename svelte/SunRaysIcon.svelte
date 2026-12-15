<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 15.73a5.76 5.76 0 0 1 11.53 0z'/><path d='M12 7.32L12 4.43M17.95 9.78L19.99 7.74M6.05 9.78L4.01 7.74M2.88 15.73h18.25M7.2 19.57h9.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.24 15.73a5.76 5.76 0 0 1 11.53 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 15.73a5.76 5.76 0 0 1 11.53 0z'/><path d='M12 7.32L12 4.43M17.95 9.78L19.99 7.74M6.05 9.78L4.01 7.74M2.88 15.73h18.25M7.2 19.57h9.61'/></g>", "color": "<g fill=\"#fdba74\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/></g><g fill=\"none\" stroke=\"#fdba74\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g><g fill=\"#f97316\" stroke=\"none\"><path d='M3.5 14.5H5.7Q5.8 13.7 6.1 13Q6.6 11.8 7.5 11Q8.4 10.1 9.5 9.6Q10.7 9.1 12 9.1Q13.3 9.1 14.5 9.6Q15.6 10.1 16.5 11Q17.4 11.8 17.9 13Q18.2 13.7 18.3 14.5H20.5Q20.7 14.5 20.9 14.5Q21.1 14.6 21.2 14.8Q21.3 14.9 21.4 15.1Q21.5 15.3 21.5 15.5Q21.5 15.7 21.4 15.9Q21.3 16 21.2 16.2Q21.1 16.3 20.9 16.4Q20.7 16.5 20.5 16.5H3.5Q3.3 16.5 3.1 16.4Q2.9 16.3 2.8 16.2Q2.7 16 2.6 15.9Q2.5 15.7 2.5 15.5Q2.5 15.3 2.6 15.1Q2.7 14.9 2.8 14.8Q2.9 14.6 3.1 14.5Q3.3 14.5 3.5 14.5Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
