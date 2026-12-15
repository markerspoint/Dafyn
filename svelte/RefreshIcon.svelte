<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z'/><path d='M4.51 14.01A7.75 7.75 0 0 1 15.88 5.29'/><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z' transform='rotate(180 12 12)'/><path d='M4.51 14.01A7.75 7.75 0 0 1 15.88 5.29' transform='rotate(180 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z'/><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.51 14.01A7.75 7.75 0 0 1 15.88 5.29'/><path d='M4.51 14.01A7.75 7.75 0 0 1 15.88 5.29' transform='rotate(180 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z'/><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z'/><path d='M4.51 14.01A7.75 7.75 0 0 1 15.88 5.29'/><path d='M19.41 6.72Q19.77 7.54 18.88 7.63L13.9 8.16Q13.01 8.25 13.46 7.47L16.56 2.1Q17.01 1.32 17.37 2.15Z' transform='rotate(180 12 12)'/><path d='M4.51 14.01A7.75 7.75 0 0 1 15.88 5.29' transform='rotate(180 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
