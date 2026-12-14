import {defineArrayMember, defineField, defineType} from 'sanity'

export const wineSection = defineType({
  name: 'wineSection',
  title: 'Wine Group',
  type: 'object',

  fields: [
    defineField({
      name: 'title',
      title: 'Heading',
      description: 'Subsection heading.',
      type: 'string',
      initialValue: 'Wine',
      validation: (rule) => rule.required().error('Enter a heading.'),
    }),
    defineField({
      name: 'subsections',
      title: 'Wine Subsections',
      type: 'array',
      description: 'Creates a titled sub-section within the wine section. Example: Red, White, Sparkling, Etc.',
      of: [
        defineArrayMember({type: 'wineSubsection'}),
      ],
      validation: (rule) =>
        rule.required().min(1).error('Add at least one wine subsection.'),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      description: 'Images are displayed at the bottom of the subsection. Note: Drag to reorder.',
      of: [
        defineArrayMember({type: 'menuImage'}),
        defineArrayMember({type: 'menuImageDiptych'}),
      ],
    }),
  ],

  preview: {
    select: {
      title: 'title',
    },
  },
})