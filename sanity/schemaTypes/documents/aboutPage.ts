import {defineArrayMember, defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'story',
      title: 'Our Story Paragraph',
      description: 'Note: Add line breaks as they should appear on site.',
      type: 'simplePortableText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cards',
      title: 'Press Cards',
      description: 'Each item creates a stacking card.',
      type: 'array',
      of: [
        defineArrayMember({type: 'fullQuoteCard'}),
        defineArrayMember({type: 'simpleQuoteCard'}),
        defineArrayMember({type: 'dialogueCard'}),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'About Page'}
    },
  },
})