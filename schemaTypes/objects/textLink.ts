import {defineField} from 'sanity'

/**
 * Посилання прямо в тексті: виділіть слова → іконка ланцюжка «Посилання в тексті».
 * Можна вибрати сторінку сайту зі списку (URL підставиться сам і не зламається
 * при зміні slug) або вписати URL вручну.
 */
export const textLinkAnnotation = defineField({
  name: 'textLink',
  type: 'object',
  title: 'Посилання в тексті',
  fields: [
    defineField({
      name: 'reference',
      type: 'reference',
      title: 'Сторінка сайту',
      description: 'Послуга, підпослуга, проєкт або стаття блогу',
      to: [{type: 'page'}, {type: 'blogPost'}, {type: 'projectPage'}],
    }),
    defineField({
      name: 'href',
      type: 'string',
      title: 'Або URL',
      description: 'Наприклад /tagprisberegner або https://… (якщо сторінку не вибрано)',
    }),
    defineField({
      name: 'blank',
      type: 'boolean',
      title: 'Відкривати в новій вкладці',
      initialValue: false,
    }),
  ],
  validation: (rule) =>
    rule.custom((value: {reference?: unknown; href?: string} | undefined) =>
      value?.reference || value?.href?.trim()
        ? true
        : 'Виберіть сторінку або впишіть URL',
    ),
})
