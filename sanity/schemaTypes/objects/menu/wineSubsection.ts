import {defineArrayMember, defineField, defineType} from 'sanity'

export const wineSubsection = defineType({
  name: 'wineSubsection',
  title: 'Wine Subsection',
  type: 'object',

  fields: [
    defineField({
      name: 'title',
      title: 'Subsection Title',
      description: 'Example: Red, White, Sparkling, Etc.',
      type: 'string',
      validation: (rule) => rule.required().error('Enter a subsection title'),
    }),
    defineField({
      name: 'items',
      title: 'Wines',
      description: 'Each item corresponding to the above subsection.',
      type: 'array',
      of: [defineArrayMember({type: 'wineItem'})],
      validation: (rule) => rule.required().min(1).error('Add at least one wine.'),
    }),
  ],

  preview: {
    select: {
      title: 'title',
    },
  },
})
