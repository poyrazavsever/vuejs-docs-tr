import TreeItem from './TreeItem.vue'

const treeData = {
  name: 'Ağacım',
  children: [
    { name: 'merhaba' },
    { name: 'nasıl' },
    {
      name: 'alt klasör',
      children: [
        {
          name: 'alt klasör',
          children: [{ name: 'merhaba' }, { name: 'nasıl' }]
        },
        { name: 'merhaba' },
        { name: 'nasıl' },
        {
          name: 'alt klasör',
          children: [{ name: 'merhaba' }, { name: 'nasıl' }]
        }
      ]
    }
  ]
}

export default {
  components: {
    TreeItem
  },
  data() {
    return {
      treeData
    }
  }
}
