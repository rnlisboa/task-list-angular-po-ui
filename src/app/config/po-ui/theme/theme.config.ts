import {
  PoTheme,
  PoThemeA11yEnum,
  PoThemeTypeEnum,
} from '@po-ui/ng-components';

export const corporateTheme: PoTheme = {
  name: 'corporate',
  type: [
    {
      light: {
        color: {
          brand: {
            '01': {
              base: '#2A5C8D',
              light: '#4D7BA5',
              dark: '#1D4364',
            },
            '02': { base: '#FF6B35' },
            '03': { base: '#00CC66' },
          },
          neutral: {
            /* Tons de cinza */
          },
          feedback: {
            /* Cores de feedback */
          },
        },
        onRoot: {
          '--font-family': "'Inter', sans-serif",
          '--border-radius': '6px',
          '--po-density-header-padding':
            '2rem' /* Padding em headers (inclui pages, page slide e modal) */,
          '--po-density-content-padding':
            '1rem' /* Padding em contents (inclui pages, container, list view, page slide, modal, stepper, disclaimer-group) */,
          '--po-density-footer-padding':
            '1rem' /* Padding em footers (inclui modal e page slide) */,
          '--po-density-gap-header-content':
            '1rem' /* Espaço interno entre o header e o content (inclui pages, tabs e stepper) */,
          '--po-density-gap-spacing':
            '1rem' /* Espaço interno entre blocos de conteúdo presentes no header e content (inclui dividers e gaps) */,
          '--po-density-floating-padding':
            '0.5rem' /* Padding interno de componentes flutuantes como tooltip e popover */,
        },
        perComponent: {
          'po-button': {
            '--padding': '0.75rem 1.5rem',
            '--font-weight': '600',
          },
        },
      },
      dark: {
        /* Configurações dark mode */
      },
      a11y: PoThemeA11yEnum.AAA,
    },
    {
      light: {
        /* Configurações tema claro para A11y AA*/
      },
      dark: {
        /* Configurações tema escuro para A11y AA*/
      },
      a11y: PoThemeA11yEnum.AA,
    },
  ],
  active: { type: PoThemeTypeEnum.light, a11y: PoThemeA11yEnum.AAA },
};
