/**
 * lh-autocomplete 属性与事件的对外类型（消费 share core autocomplete 契约）
 */
export type { LhAutocompleteProps } from './logic'
export {
  buildMaskStyle,
  buildPopperStyle,
  filterAutocompleteSuggestions,
  getAutocompleteClasses,
  getAutocompleteOptionClasses,
  getAutocompleteValue,
  getInitialPopperStyle,
  LH_AUTOCOMPLETE_DEFAULTS,
} from './logic'
export type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'
