import { sva } from 'styled-system/css'

export const dialogStyles = sva({
  slots: ['overlay', 'content', 'header', 'titleWrap', 'title', 'description', 'close', 'body'],
  base: {
    overlay: {
      position: 'fixed',
      inset: '0',
      zIndex: '200',
      bg: 'black/75',
      backdropFilter: 'blur(20px)',
    },
    content: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: '300',
      width: 'calc(100% - 2rem)',
      maxWidth: '720px',
      maxHeight: 'min(90vh, 900px)',
      display: 'flex',
      flexDirection: 'column',
      bg: 'surface',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'border.subtle',
      borderRadius: 'lg',
      boxShadow: {
        base: '0 0 24px token(colors.black/12)',
        _dark: '0 0 24px token(colors.black/45)',
        _osDark: '0 0 24px token(colors.black/45)',
      },
      outline: 'none',
      overflow: 'hidden',
    },
    header: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'md',
      p: 'xl',
      borderBottomWidth: '1px',
      borderBottomStyle: 'solid',
      borderBottomColor: 'border.subtle',
    },
    titleWrap: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2xs',
      minW: '0',
    },
    title: {
      fontSize: 'lg',
      fontWeight: '700',
      textWrap: 'balance',
      color: 'neutral',
    },
    description: {
      fontSize: 'sm',
      color: 'text.muted',
    },
    close: {
      display: 'inline-flex',
      alignItems: 'center',
      cursor: 'pointer',
      flexShrink: 0,
      color: {
        base: 'grey.800',
        _dark: 'primary',
        _osDark: 'primary',
      },
      fontSize: 'lg',
    },
    body: {
      p: 'xl',
      overflow: 'auto',
      flex: '1',
      minH: '0',
    },
  },
})

export const rawDialogStyles = dialogStyles.raw()
