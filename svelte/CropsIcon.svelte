<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.74c0 -2.69 -1.86 -4.14 -4.14 -4.14 0 2.69 1.65 4.14 4.14 4.14z'/><path d='M12 8.44c0 -2.54 1.76 -3.91 3.91 -3.91 0 2.54 -1.56 3.91 -3.91 3.91z'/><path d='M6.03 14.88c0 -1.64 -1.14 -2.53 -2.53 -2.53 0 1.64 1.01 2.53 2.53 2.53z'/><path d='M17.97 14.88c0 -1.64 1.14 -2.53 2.53 -2.53 0 1.64 -1.01 2.53 -2.53 2.53z'/><path d='M3.73 19.47h16.54M12 19.47V7.07M6.03 19.47v-4.59M17.97 19.47v-4.59'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.74c0 -2.69 -1.86 -4.14 -4.14 -4.14 0 2.69 1.65 4.14 4.14 4.14z'/><path d='M12 8.44c0 -2.54 1.76 -3.91 3.91 -3.91 0 2.54 -1.56 3.91 -3.91 3.91z'/><path d='M6.03 14.88c0 -1.64 -1.14 -2.53 -2.53 -2.53 0 1.64 1.01 2.53 2.53 2.53z'/><path d='M17.97 14.88c0 -1.64 1.14 -2.53 2.53 -2.53 0 1.64 -1.01 2.53 -2.53 2.53z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.73 19.47h16.54M12 19.47V7.07M6.03 19.47v-4.59M17.97 19.47v-4.59'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 10.74c0 -2.69 -1.86 -4.14 -4.14 -4.14 0 2.69 1.65 4.14 4.14 4.14z'/><path d='M12 8.44c0 -2.54 1.76 -3.91 3.91 -3.91 0 2.54 -1.56 3.91 -3.91 3.91z'/><path d='M6.03 14.88c0 -1.64 -1.14 -2.53 -2.53 -2.53 0 1.64 1.01 2.53 2.53 2.53z'/><path d='M17.97 14.88c0 -1.64 1.14 -2.53 2.53 -2.53 0 1.64 -1.01 2.53 -2.53 2.53z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.74c0 -2.69 -1.86 -4.14 -4.14 -4.14 0 2.69 1.65 4.14 4.14 4.14z'/><path d='M12 8.44c0 -2.54 1.76 -3.91 3.91 -3.91 0 2.54 -1.56 3.91 -3.91 3.91z'/><path d='M6.03 14.88c0 -1.64 -1.14 -2.53 -2.53 -2.53 0 1.64 1.01 2.53 2.53 2.53z'/><path d='M17.97 14.88c0 -1.64 1.14 -2.53 2.53 -2.53 0 1.64 -1.01 2.53 -2.53 2.53z'/><path d='M3.73 19.47h16.54M12 19.47V7.07M6.03 19.47v-4.59M17.97 19.47v-4.59'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
