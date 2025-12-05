import { select } from '@inquirer/prompts'
import { sendCommand } from './send.js'
import { receiveCommand } from './receive.js'

export async function startCommand() {
  const mode = await select({
    message: 'What do you want to do?',
    choices: ['send', 'receive'],
  })

  if (mode === 'send') {
    sendCommand()
  } else {
    receiveCommand()
  }
}
