import fileSelector from 'inquirer-file-selector'

export async function receiveCommand() {
  const receivePath = await fileSelector({
    message: 'Select a directory to save:',
    type: 'directory',
    filter: file => file.isDirectory(),
    allowCancel: true,
  })
}
