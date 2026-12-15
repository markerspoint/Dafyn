<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 7.8L7.53 9.67L7.53 15.11L5.96 13.55L4.39 15.11z'/><path d='M10.43 10.53L13.57 10.53L13.57 16.92L12 15.36L10.43 16.92z'/><path d='M16.47 9.67L19.61 7.8L19.61 15.11L18.04 13.55L16.47 15.11z'/><path d='M3.5 7.08Q12 14.24 20.5 7.08'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 7.8L7.53 9.67L7.53 15.11L5.96 13.55L4.39 15.11z'/><path d='M10.43 10.53L13.57 10.53L13.57 16.92L12 15.36L10.43 16.92z'/><path d='M16.47 9.67L19.61 7.8L19.61 15.11L18.04 13.55L16.47 15.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.08Q12 14.24 20.5 7.08' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.39 7.8L7.53 9.67L7.53 15.11L5.96 13.55L4.39 15.11z'/><path d='M10.43 10.53L13.57 10.53L13.57 16.92L12 15.36L10.43 16.92z'/><path d='M16.47 9.67L19.61 7.8L19.61 15.11L18.04 13.55L16.47 15.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 7.8L7.53 9.67L7.53 15.11L5.96 13.55L4.39 15.11z'/><path d='M10.43 10.53L13.57 10.53L13.57 16.92L12 15.36L10.43 16.92z'/><path d='M16.47 9.67L19.61 7.8L19.61 15.11L18.04 13.55L16.47 15.11z'/><path d='M3.5 7.08Q12 14.24 20.5 7.08'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 7.8L7.53 9.67L7.53 15.11L5.96 13.55L4.39 15.11z'/><path d='M10.43 10.53L13.57 10.53L13.57 16.92L12 15.36L10.43 16.92z'/><path d='M16.47 9.67L19.61 7.8L19.61 15.11L18.04 13.55L16.47 15.11z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7.08Q12 14.24 20.5 7.08' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
