import * as vscode from 'vscode'
import {CommandId} from '../constants'
import {Injectable} from '../lib'
import {logAndShowErrorMessage} from '../utils/errors'
import {getExternalAuthenticationCallbackUri} from '../utils/oauth'

@Injectable()
export class CopyOAuthCallbackUrlCommand implements vscode.Disposable {
  private readonly disposable: vscode.Disposable

  constructor() {
    this.disposable = vscode.commands.registerCommand(CommandId.CopyOAuthCallbackUrl, this.run, this)
  }

  dispose() {
    this.disposable.dispose()
  }

  async run() {
    try {
      const callbackUri = await getExternalAuthenticationCallbackUri()
      await vscode.env.clipboard.writeText(callbackUri.toString())
      await vscode.window.showInformationMessage(`Copied OAuth callback URL: ${callbackUri.toString()}`)
    } catch (error) {
      logAndShowErrorMessage(error, 'copy the OAuth callback URL')
    }
  }
}
