<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='10.88' r='2.47'/><path d='M8.79 8.41C10.52 4.23 15.95 3.24 19.4 7.43l0.49 3.46'/><path d='M2.88 13.35h18.25M5.1 13.35v5.91M18.9 13.35v5.91'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.49' cy='10.96' r='2.3'/><path d='M7.59 8.11C9.52 3.24 16.23 2.05 20.13 6.78L18.34 8.94C15.58 5.63 11.63 6.37 10.44 9.21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.26h17M5.57 13.26v5.51M18.43 13.26v5.51' stroke-width='1.5'/><path d='M18.89 7.74l0.46 3.22' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='6.09' cy='10.88' r='2.47'/><path d='M7.27 7.82C9.34 2.6 16.54 1.32 20.73 6.4L18.81 8.72C15.84 5.16 11.6 5.96 10.33 9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.09' cy='10.88' r='2.47'/><path d='M8.79 8.41C10.52 4.23 15.95 3.24 19.4 7.43l0.49 3.46'/><path d='M2.88 13.35h18.25M5.1 13.35v5.91M18.9 13.35v5.91'/></g>", "color": "<g fill=\"#0ea5e9\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.49' cy='10.96' r='2.3'/><path d='M7.59 8.11C9.52 3.24 16.23 2.05 20.13 6.78L18.34 8.94C15.58 5.63 11.63 6.37 10.44 9.21z'/></g><g fill=\"none\" stroke=\"#0ea5e9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.26h17M5.57 13.26v5.51M18.43 13.26v5.51' stroke-width='1.5'/><path d='M18.89 7.74l0.46 3.22' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
