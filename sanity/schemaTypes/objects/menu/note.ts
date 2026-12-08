import {defineField, defineType} from 'sanity'

export const note = defineType({
  name: 'note',
  title: 'Note',
  type: 'object',

  fields: [
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Note', subtitle: 'Additional Information'}
    },
  },
})
