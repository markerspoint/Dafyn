<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.55 14.35L15.86 18.9A8.51 8.51 0 0 1 8.14 18.9L10.45 14.35A3.4 3.4 0 0 0 13.55 14.35z'/><path d='M8.6 11.14L3.5 10.87A8.51 8.51 0 0 1 7.36 4.18L10.14 8.46A3.4 3.4 0 0 0 8.6 11.14z'/><path d='M13.86 8.46L16.64 4.18A8.51 8.51 0 0 1 20.5 10.87L15.4 11.14A3.4 3.4 0 0 0 13.86 8.46z'/><circle cx='12' cy='11.32' r='1.22'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.55 14.35L15.86 18.9A8.51 8.51 0 0 1 8.14 18.9L10.45 14.35A3.4 3.4 0 0 0 13.55 14.35z'/><path d='M8.6 11.14L3.5 10.87A8.51 8.51 0 0 1 7.36 4.18L10.14 8.46A3.4 3.4 0 0 0 8.6 11.14z'/><path d='M13.86 8.46L16.64 4.18A8.51 8.51 0 0 1 20.5 10.87L15.4 11.14A3.4 3.4 0 0 0 13.86 8.46z'/><circle cx='12' cy='11.32' r='1.22'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.55 14.35L15.86 18.9A8.51 8.51 0 0 1 8.14 18.9L10.45 14.35A3.4 3.4 0 0 0 13.55 14.35z'/><path d='M8.6 11.14L3.5 10.87A8.51 8.51 0 0 1 7.36 4.18L10.14 8.46A3.4 3.4 0 0 0 8.6 11.14z'/><path d='M13.86 8.46L16.64 4.18A8.51 8.51 0 0 1 20.5 10.87L15.4 11.14A3.4 3.4 0 0 0 13.86 8.46z'/><circle cx='12' cy='11.32' r='1.22'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.55 14.35L15.86 18.9A8.51 8.51 0 0 1 8.14 18.9L10.45 14.35A3.4 3.4 0 0 0 13.55 14.35z'/><path d='M8.6 11.14L3.5 10.87A8.51 8.51 0 0 1 7.36 4.18L10.14 8.46A3.4 3.4 0 0 0 8.6 11.14z'/><path d='M13.86 8.46L16.64 4.18A8.51 8.51 0 0 1 20.5 10.87L15.4 11.14A3.4 3.4 0 0 0 13.86 8.46z'/><circle cx='12' cy='11.32' r='1.22'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
