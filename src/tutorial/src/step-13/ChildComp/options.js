export default {
  emits: ['response'],
  created() {
    this.$emit('response', 'alt bileşenden merhaba')
  }
}
