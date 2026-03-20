import { css } from '@emotion/react';
import { darken, lighten } from '@embeddedchat/ui-elements';

export const getChatInputStyles = ({ theme }) => {
  const styles = {
    inputWithFormattingBox: css`
      border: 1.5px solid ${theme.colors.border};
      border-radius: ${theme.radius};
      margin: 0.75rem 1.5rem 1rem 1.5rem;
      background-color: ${theme.colors.secondary};
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      transition: all 0.2s ease;

      &:hover {
        border-color: ${lighten(theme.colors.border, 0.2)};
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
      }

      &.focused {
        border: 1.5px solid ${theme.colors.primary};
        box-shadow: 0 4px 16px ${theme.colors.primary}30;
      }
    `,

    inputBox: css`
      display: flex;
      align-items: flex-end;
      flex-direction: row;
      padding: 0.75rem;
      gap: 0.5rem;
    `,

    textInput: css`
      flex: 1;
      word-wrap: break-word;
      white-space: pre-wrap;
      overflow: auto;
      overflow-x: hidden;
      resize: none;
      border: none;
      outline: none;
      font-size: 14px;
      background: transparent;
      color: ${theme.colors.foreground};
      max-height: 120px;
      font-family: inherit;

      &:focus {
        border: none;
        outline: none;
      }

      &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }

      &::placeholder {
        color: ${theme.colors.accentForeground};
        opacity: 0.6;
      }
    `,
  };

  return styles;
};

export const getChatInputToolbarStyles = ({ theme, mode }) => {
  const styles = {
    chatFormat: css`
      bottom: 0;
      padding: 0.2rem;
      align-items: center;
      background-color: ${mode === 'light'
        ? darken(theme.colors.background, 0.03)
        : lighten(theme.colors.background, 1)};
      display: flex;
      position: relative;
      flex-direction: row;
      gap: 0.375rem;
      border-radius: 0 0 ${theme.radius} ${theme.radius};
    `,
  };

  return styles;
};

export const getFormatterStyles = ({ theme }) => {
  const styles = {
    toolboxContainer: css`
      display: flex;
      position: absolute;
      bottom: 100%;
      left: auto;
      z-index: 1101;
    `,

    toolbox: css`
      display: flex;
      background-color: ${theme.colors.background};
      box-shadow: 0 0 2px ${theme.colors.foreground};
      gap: 0.25rem;
      padding: 0.25rem;
      border-radius: ${theme.radius};
    `,
  };

  return styles;
};
