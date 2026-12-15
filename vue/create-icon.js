import * as Vue from 'vue';

const escape = (text) =>
    String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let counter = 0;

/**
 * Makes a Dafyn icon component for Vue 3 from its three drawings. Props: variant
 * ('line', 'solid', 'duo', 'color' or 'tonal'), size (24 by default) and title (names it for screen readers).
 */
export default function createIcon(name, drawings) {
    return Vue.defineComponent({
        name,
        props: {
            variant: { type: String, default: 'line' },
            size: { type: [Number, String], default: 24 },
            title: { type: String, default: undefined },
        },
        setup(props) {
            // Each icon on the page names its own mask, so solid icons never share cut-outs.
            const id = 'dafyn' + String(Vue.useId ? Vue.useId() : 'v' + ++counter).replace(/[^a-zA-Z0-9_-]/g, '');

            return () =>
                Vue.h('svg', {
                    xmlns: 'http://www.w3.org/2000/svg',
                    width: props.size,
                    height: props.size,
                    viewBox: '0 0 24 24',
                    role: props.title ? 'img' : undefined,
                    'aria-hidden': props.title ? undefined : 'true',
                    focusable: 'false',
                    innerHTML:
                        (props.title ? '<title>' + escape(props.title) + '</title>' : '') +
                        (drawings[props.variant] ?? drawings.line).split('MASK').join(id),
                });
        },
    });
}
