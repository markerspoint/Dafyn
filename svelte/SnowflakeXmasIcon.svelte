<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9L14.6 10.5L14.6 13.5L12 15L9.4 13.5L9.4 10.5z'/><path d='M12 8.75L12 2.5M14.81 10.38L20.23 7.25M14.81 13.62L20.23 16.75M12 15.25L12 21.5M9.19 13.62L3.77 16.75M9.19 10.38L3.77 7.25M12 5.25l-1.72 -1.45M12 5.25l1.72 -1.45M17.85 8.62l0.39 -2.22M17.85 8.62l2.11 0.77M17.85 15.38l2.11 -0.77M17.85 15.38l0.39 2.22M12 18.75l1.72 1.45M12 18.75l-1.72 1.45M6.15 15.38l-0.39 2.22M6.15 15.38l-2.11 -0.77M6.15 8.62l-2.11 0.77M6.15 8.62l-0.39 -2.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9L14.6 10.5L14.6 13.5L12 15L9.4 13.5L9.4 10.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.75L12 2.5M14.81 10.38L20.23 7.25M14.81 13.62L20.23 16.75M12 15.25L12 21.5M9.19 13.62L3.77 16.75M9.19 10.38L3.77 7.25M12 5.25l-1.72 -1.45M12 5.25l1.72 -1.45M17.85 8.62l0.39 -2.22M17.85 8.62l2.11 0.77M17.85 15.38l2.11 -0.77M17.85 15.38l0.39 2.22M12 18.75l1.72 1.45M12 18.75l-1.72 1.45M6.15 15.38l-0.39 2.22M6.15 15.38l-2.11 -0.77M6.15 8.62l-2.11 0.77M6.15 8.62l-0.39 -2.22'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 9L14.6 10.5L14.6 13.5L12 15L9.4 13.5L9.4 10.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9L14.6 10.5L14.6 13.5L12 15L9.4 13.5L9.4 10.5z'/><path d='M12 8.75L12 2.5M14.81 10.38L20.23 7.25M14.81 13.62L20.23 16.75M12 15.25L12 21.5M9.19 13.62L3.77 16.75M9.19 10.38L3.77 7.25M12 5.25l-1.72 -1.45M12 5.25l1.72 -1.45M17.85 8.62l0.39 -2.22M17.85 8.62l2.11 0.77M17.85 15.38l2.11 -0.77M17.85 15.38l0.39 2.22M12 18.75l1.72 1.45M12 18.75l-1.72 1.45M6.15 15.38l-0.39 2.22M6.15 15.38l-2.11 -0.77M6.15 8.62l-2.11 0.77M6.15 8.62l-0.39 -2.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
