import fileSelector from 'inquirer-file-selector'

export async function sendCommand() {
  const sendPath = await fileSelector({
    message: 'Select a file or directory to send:',
    type: 'file+directory',
    allowCancel: true,
  })
}
