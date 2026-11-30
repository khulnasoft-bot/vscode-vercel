import * as vscode from 'vscode'
import {ConfigId} from '../constants'

export const extensionId = 'frenco.vscode-vercel'
export const authenticationCallbackPath = '/authenticate'

function getConfiguredRedirectUri() {
  return vscode.workspace.getConfiguration().get<string>(ConfigId.AuthenticationRedirectUri)?.trim()
}

export function getRedirectUri() {
  return getConfiguredRedirectUri() || process.env.REDIRECT_URI
}

export function getAuthenticationCallbackUri() {
  return vscode.Uri.parse(`${vscode.env.uriScheme}://${extensionId}${authenticationCallbackPath}`)
}

export function getExternalAuthenticationCallbackUri() {
  return vscode.env.asExternalUri(getAuthenticationCallbackUri())
}

export function isOAuthAvailable() {
  if (getConfiguredRedirectUri()) return true

  return process.env.REDIRECT_URI.startsWith(vscode.env.uriScheme)
}
