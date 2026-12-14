import {defineArrayMember, defineField, defineType} from 'sanity'

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().error('Add a title.'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      description: 'Click Generate.',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('Generate slug'),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
      validation: (rule) => rule.required().error('Add an author.'),
    }),
    defineField({
      name: 'publishedDate',
      title: 'Published Date',
      type: 'date',
      validation: (rule) => rule.required().error('Add date.'),
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'string',
        }),
      ],
      options: {
        list: [
          {title: 'Feature', value: 'feature'},
          {title: 'News', value: 'news'},
          {title: 'Recipe', value: 'recipe'},
          {title: 'Playlist', value: 'playlist'},
        ],
        layout: 'grid',
      },
      validation: (rule) => rule.required().min(1).unique().error('Select at least one category.'),
    }),
    defineField({
      name: 'mainMedia',
      title: 'Main Media',
      type: 'mainMedia',
      validation: (rule) => rule.required().error('Add main media.'),
    }),
    defineField({
      name: 'featuredText',
      title: 'Featured Text',
      description: 'Note: Add line breaks as they should appear on site.',
      type: 'simplePortableText',
      validation: (rule) => rule.required().error('Enter a featured text.'),
    }),
    defineField({
      name: 'content',
      title: 'Post Content',
      description: 'Each item adds a content module to the blog post.',
      type: 'array',
      of: [
        defineArrayMember({type: 'textBlock'}),
        defineArrayMember({type: 'postImage'}),
        defineArrayMember({type: 'imageDiptych'}),
        defineArrayMember({type: 'pullQuote'}),
        defineArrayMember({type: 'interviewEntry'}),
        defineArrayMember({type: 'ingredientsBlock'}),
        defineArrayMember({type: 'instructionsBlock'}),
      ],
      validation: (rule) => rule.required().min(1).error('Add at least one content module.'),
    }),
    defineField({
      name: 'credits',
      title: 'Credits',
      type: 'creditsBlock',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'author',
      media: 'mainImage',
    },
  },
})
