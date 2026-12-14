import {defineField, defineType} from 'sanity'

const colorOptions = [
  {title: 'Brown', value: 'brown'},
  {title: 'Beige', value: 'beige'},
  {title: 'Cool Grey', value: 'coolGrey'},
  {title: 'Warm Grey', value: 'warmGrey'},
  {title: 'Light Navy', value: 'lightNavy'},
  {title: 'Medium Navy', value: 'mediumNavy'},
  {title: 'Dark Navy', value: 'darkNavy'},
  {title: 'Yellow', value: 'yellow'},
  {title: 'Green', value: 'green'},
  {title: 'Blue', value: 'blue'},
]

export const newsletterCard = defineType({
  name: 'newsletterCard',
  title: 'Homepage',
  type: 'document',

  groups: [
    {name: 'hero', title: 'Homepage Video', default: true},
    {name: 'newsletter', title: 'Newsletter Card'},
  ],

  fields: [
    defineField({
      name: 'heroVideo',
      title: 'Video',
      description: 'Homepage hero video.',
      type: 'mux.video',
      group: 'hero',
    }),

    defineField({
      name: 'headline',
      title: 'Headline',
      description: 'Newsletter card headline.',
      type: 'string',
      group: 'newsletter',
      validation: (rule) => rule.required().error('Add an author.'),
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      description: 'Newsletter card background color.',
      type: 'string',
      group: 'newsletter',
      options: {list: colorOptions},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'textColor',
      title: 'Text Color',
      description: 'Newsletter card text color.',
      type: 'string',
      group: 'newsletter',
      options: {list: colorOptions},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      description: 'Newsletter card image.',
      type: 'image',
      group: 'newsletter',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
  ],

  preview: {
    prepare() {
      return {title: 'Homepage'}
    },
  },
})
