<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11c0-2.93-2.02-4.50-4.50-4.50 0 2.93 1.80 4.50 4.50 4.50z'/><path d='M12 8.5c0-2.76 1.91-4.25 4.25-4.25 0 2.76-1.70 4.25-4.25 4.25z'/><path d='M5.5 15.5c0-1.79-1.24-2.75-2.75-2.75 0 1.79 1.10 2.75 2.75 2.75z'/><path d='M18.5 15.5c0-1.79 1.24-2.75 2.75-2.75 0 1.79-1.10 2.75-2.75 2.75z'/><path d='M3 20.5h18M12 20.5V7M5.5 20.5v-5M18.5 20.5v-5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11c0-2.93-2.02-4.50-4.50-4.50 0 2.93 1.80 4.50 4.50 4.50z'/><path d='M12 8.5c0-2.76 1.91-4.25 4.25-4.25 0 2.76-1.70 4.25-4.25 4.25z'/><path d='M5.5 15.5c0-1.79-1.24-2.75-2.75-2.75 0 1.79 1.10 2.75 2.75 2.75z'/><path d='M18.5 15.5c0-1.79 1.24-2.75 2.75-2.75 0 1.79-1.10 2.75-2.75 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5h18M12 20.5V7M5.5 20.5v-5M18.5 20.5v-5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 11c0-2.93-2.02-4.50-4.50-4.50 0 2.93 1.80 4.50 4.50 4.50z'/><path d='M12 8.5c0-2.76 1.91-4.25 4.25-4.25 0 2.76-1.70 4.25-4.25 4.25z'/><path d='M5.5 15.5c0-1.79-1.24-2.75-2.75-2.75 0 1.79 1.10 2.75 2.75 2.75z'/><path d='M18.5 15.5c0-1.79 1.24-2.75 2.75-2.75 0 1.79-1.10 2.75-2.75 2.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 11c0-2.93-2.02-4.50-4.50-4.50 0 2.93 1.80 4.50 4.50 4.50z'/><path d='M12 8.5c0-2.76 1.91-4.25 4.25-4.25 0 2.76-1.70 4.25-4.25 4.25z'/><path d='M5.5 15.5c0-1.79-1.24-2.75-2.75-2.75 0 1.79 1.10 2.75 2.75 2.75z'/><path d='M18.5 15.5c0-1.79 1.24-2.75 2.75-2.75 0 1.79-1.10 2.75-2.75 2.75z'/><path d='M3 20.5h18M12 20.5V7M5.5 20.5v-5M18.5 20.5v-5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
