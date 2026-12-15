<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 3.87L11.18 8.56Q12 9.7 12.82 8.56L17.83 3.87A1.28 1.28 0 0 1 19.63 5.67L14.64 10.34 14.05 15.26V19.36A1.14 1.14 0 0 1 11.77 19.36V17.76L7.9 17.63A1.23 1.23 0 0 1 7.67 15.17L9.95 15.03 9.36 10.34 4.37 5.67A1.28 1.28 0 0 1 6.17 3.87z'/><circle cx='12' cy='5.01' r='1.46'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 3.87L11.18 8.56Q12 9.7 12.82 8.56L17.83 3.87A1.28 1.28 0 0 1 19.63 5.67L14.64 10.34 14.05 15.26V19.36A1.14 1.14 0 0 1 11.77 19.36V17.76L7.9 17.63A1.23 1.23 0 0 1 7.67 15.17L9.95 15.03 9.36 10.34 4.37 5.67A1.28 1.28 0 0 1 6.17 3.87z'/><circle cx='12' cy='5.01' r='1.46'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.17 3.87L11.18 8.56Q12 9.7 12.82 8.56L17.83 3.87A1.28 1.28 0 0 1 19.63 5.67L14.64 10.34 14.05 15.26V19.36A1.14 1.14 0 0 1 11.77 19.36V17.76L7.9 17.63A1.23 1.23 0 0 1 7.67 15.17L9.95 15.03 9.36 10.34 4.37 5.67A1.28 1.28 0 0 1 6.17 3.87z'/><circle cx='12' cy='5.01' r='1.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 3.87L11.18 8.56Q12 9.7 12.82 8.56L17.83 3.87A1.28 1.28 0 0 1 19.63 5.67L14.64 10.34 14.05 15.26V19.36A1.14 1.14 0 0 1 11.77 19.36V17.76L7.9 17.63A1.23 1.23 0 0 1 7.67 15.17L9.95 15.03 9.36 10.34 4.37 5.67A1.28 1.28 0 0 1 6.17 3.87z'/><circle cx='12' cy='5.01' r='1.46'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 3.87L11.18 8.56Q12 9.7 12.82 8.56L17.83 3.87A1.28 1.28 0 0 1 19.63 5.67L14.64 10.34 14.05 15.26V19.36A1.14 1.14 0 0 1 11.77 19.36V17.76L7.9 17.63A1.23 1.23 0 0 1 7.67 15.17L9.95 15.03 9.36 10.34 4.37 5.67A1.28 1.28 0 0 1 6.17 3.87z'/><circle cx='12' cy='5.01' r='1.46'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
