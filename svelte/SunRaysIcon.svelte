<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 15.73a5.76 5.76 0 0 1 11.53 0z'/><path d='M12 7.32L12 4.43M17.95 9.78L19.99 7.74M6.05 9.78L4.01 7.74M2.88 15.73h18.25M7.2 19.57h9.61'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.24 15.73a5.76 5.76 0 0 1 11.53 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.24 15.73a5.76 5.76 0 0 1 11.53 0z'/><path d='M12 7.32L12 4.43M17.95 9.78L19.99 7.74M6.05 9.78L4.01 7.74M2.88 15.73h18.25M7.2 19.57h9.61'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.63 15.47a5.37 5.37 0 0 1 10.74 0z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.64L12 4.95M17.54 9.93L19.44 8.03M6.46 9.93L4.56 8.03M3.5 15.47h17M7.53 19.05h8.95'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
