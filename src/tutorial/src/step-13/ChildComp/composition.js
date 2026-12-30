export default {
  emits: ['response'],
  setup(props, { emit }) {
    emit('response', 'alt bileşenden merhaba')
    return {}
  }
}
