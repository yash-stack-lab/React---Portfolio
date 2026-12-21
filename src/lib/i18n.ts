/**
 * Minimal i18n for the portfolio rebuild.
 *
 * UI kit components (Tag, Toast, Breadcrumb, Drawer, etc.) call `useStrings()`
 * to look up translatable labels. The portfolio only needs English, so this is
 * a simple string map with a `t` helper.
 */

export type StringKey =
  | 'tag.remove'
  | 'breadcrumb.label'
  | 'drawer.close'
  | 'searchInput.clear'
  | 'toast.dismiss'
  | 'skeleton.loading'
  | 'loading.label'
  | 'textarea.count';

const STRINGS: Record<StringKey, string> = {
  'tag.remove': 'Remove {{label}}',
  'breadcrumb.label': 'Breadcrumb',
  'drawer.close': 'Close',
  'searchInput.clear': 'Clear {{label}}',
  'toast.dismiss': 'Dismiss',
  'skeleton.loading': 'Loading',
  'loading.label': 'Loading',
  'textarea.count': '{{count}} / {{max}}',
};

export function useStrings() {
  return {
    t: (key: StringKey, vars?: Record<string, string>): string => {
      let str = STRINGS[key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          str = str.replace(new RegExp(`{{${name}}}`, 'g'), value);
        }
      }
      return str;
    },
  };
}
