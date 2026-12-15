import {defineField, defineType} from 'sanity'

export const sitePolicies = defineType({
  name: 'sitePolicies',
  title: 'Site Policies',
  type: 'document',

  groups: [
    {name: 'privacy', title: 'Privacy & Accessibility'},
    {name: 'shipping', title: 'Shipping & Returns'},
  ],

  fields: [
    defineField({
      name: 'privacyText',
      title: 'Privacy & Accessibility',
      type: 'simplePortableText',
      group: 'privacy',
    }),
    defineField({
      name: 'privacyUpdated',
      title: 'Last Updated',
      type: 'date',
      group: 'privacy',
    }),
    defineField({
      name: 'shippingText',
      title: 'Shipping Policy',
      type: 'simplePortableText',
      group: 'shipping',
    }),
    defineField({
      name: 'shippingUpdated',
      title: 'Last Updated',
      type: 'date',
      group: 'shipping',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Site Policies'}
    },
  },
})
