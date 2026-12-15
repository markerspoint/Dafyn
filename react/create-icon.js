import { createElement, useId } from 'react';

const escape = (text) =>
    String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Makes a Dafyn icon component from its three drawings. `variant` picks the style:
 * 'line' (default), 'solid', 'duo', 'color' or 'tonal'. All but 'color' take the text colour (currentColor).
 */
export default function createIcon(displayName, drawings) {
    function Icon({ variant = 'line', size = 24, title, ...props }) {
        // Each icon on the page gets its own mask name, so solid icons never share cut-outs.
        const id = 'dafyn' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
        const markup = (title ? '<title>' + escape(title) + '</title>' : '') +
            (drawings[variant] ?? drawings.line).split('MASK').join(id);

        return createElement('svg', {
            xmlns: 'http://www.w3.org/2000/svg',
            width: size,
            height: size,
            viewBox: '0 0 24 24',
            role: title ? 'img' : undefined,
            'aria-hidden': title ? undefined : true,
            focusable: 'false',
            ...props,
            dangerouslySetInnerHTML: { __html: markup },
        });
    }
    Icon.displayName = displayName;

    return Icon;
}
