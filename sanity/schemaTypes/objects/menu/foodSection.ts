import {defineArrayMember, defineField, defineType} from 'sanity'

export const foodSection = defineType({
  name: 'foodSection',
  title: 'Food / Drink Items (With Description)',
  type: 'object',

  fields: [
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      description: 'Subsection heading.',
    }),
    defineField({
      name: 'note',
      title: 'Note',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'items',
      title: 'Items',
      description: 'Each item creates an item within the subsection. Note: Drag to reorder.',
      type: 'array',
      of: [defineArrayMember({type: 'menuItem'})],
      validation: (rule) => rule.required().min(1).error('Add at least one menu item.'),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      description: 'Images are displayed at the bottom of the subsection. Note: Drag to reorder.',
      of: [defineArrayMember({type: 'menuImage'}), defineArrayMember({type: 'menuImageDiptych'})],
    }),
  ],

  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Food group without heading',
      }
    },
  },
})
