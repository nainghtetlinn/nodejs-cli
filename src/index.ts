#!/usr/bin/env node

import chalk from 'chalk'
import figlet from 'figlet'
import { program } from 'commander'

import { startCommand } from './commands/start.js'
import { sendCommand } from './commands/send.js'
import { receiveCommand } from './commands/receive.js'

console.log(
  chalk.white(figlet.textSync('My Node CLI', { horizontalLayout: 'full' }))
)

program
  .name('cli')
  .description('CLI application for sharing files')
  .version('1.0.0')

program
  .command('start')
  .description('Sharing file by following step by step')
  .action(startCommand)

program
  .command('send')
  .description('Send a file or directory')
  .action(sendCommand)

program
  .command('receive')
  .description('Receive a file or folder')
  .action(receiveCommand)

program.parse(process.argv)
