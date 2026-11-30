import * as vscode from 'vscode'
import {AuthenticationMethod} from '../constants'
import {isOAuthAvailable} from '../utils/oauth'
import {showQuickPick} from './show-quickpick'

type AuthMethodQuickPickItem = vscode.QuickPickItem & {method?: AuthenticationMethod}

export async function showAuthenticationQuickPick() {
  const items: AuthMethodQuickPickItem[] = [
    {
      method: AuthenticationMethod.EnterAccessToken,
      label: 'Enter access token',
      detail: 'Enter an access token manually',
    },
    {
      method: AuthenticationMethod.StoredAccessToken,
      label: 'Stored access token',
      detail: 'Use access token stored by Vercel CLI',
    },
  ]

  if (isOAuthAvailable()) {
    items.unshift(
      {
        kind: vscode.QuickPickItemKind.Separator,
        label: 'Recommended',
      },
      {
        method: AuthenticationMethod.OAuth,
        label: 'OAuth',
        detail: 'Open a webpage to sign in using Vercel OAuth',
      },
      {
        kind: vscode.QuickPickItemKind.Separator,
        label: '',
      },
    )
  }

  const picked = await showQuickPick({
    title: 'Vercel Authentication',
    placeholder: 'Choose a method to sign in',
    items,
  })

  return picked?.method
}
