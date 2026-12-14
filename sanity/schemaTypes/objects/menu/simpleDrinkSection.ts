import {defineArrayMember, defineField, defineType} from 'sanity'

export const simpleDrinkSection = defineType({
  name: 'simpleDrinkSection',
  title: 'Food / Drink Items (Without Description)',
  type: 'object',

  fields: [
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      description: 'Subsection heading.',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      description: 'Each item creates an item within the subsection. Note: Drag to reorder.',
      type: 'array',
      of: [defineArrayMember({type: 'drinkItem'})],
      validation: (rule) => rule.required().min(1).error('Add at least one menu item.'),
    }),
  ],

  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Drink group without heading',
      }
    },
  },
})
