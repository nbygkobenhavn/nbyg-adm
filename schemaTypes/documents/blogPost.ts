import type {Rule} from 'sanity'
import {defineField, defineType} from 'sanity'
import {DocumentTextIcon, LinkIcon} from '@sanity/icons'
import {slugify} from '../utils/slugify'

// Як показувати посилання в статті: текстом у реченні чи окремою кнопкою.
// Порожнє значення (старі посилання) = автоматично: кнопка, якщо посилання
// займає весь абзац, інакше текст.
const linkStyleField = {
  name: 'style',
  type: 'string',
  title: 'Вигляд',
  options: {
    list: [
      {title: 'Текст (в реченні)', value: 'text'},
      {title: 'Кнопка', value: 'button'},
    ],
    layout: 'radio',
    direction: 'horizontal',
  },
  initialValue: 'text',
}

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Стаття блогу',
  type: 'document',
  fields: [
    // Hero секція
    defineField({
      name: 'heroTitle',
      type: 'string',
      title: 'Заголовок (Hero секція)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroDescription',
      type: 'text',
      title: 'Опис (Hero секція)',
      description: 'Опис для Hero секції (можна додати перенос рядків)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroDesktopImage',
      type: 'image',
      title: 'Зображення для десктопа (Hero секція)',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Альтернативний текст',
          description: 'Важливо для SEO та доступності',
          validation: (rule: Rule) => rule.required().warning('Додайте alt-текст: опишіть, що на фото'),
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroMobileImage',
      type: 'image',
      title: 'Зображення для мобільних (Hero секція)',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Альтернативний текст',
          description: 'Важливо для SEO та доступності',
          validation: (rule: Rule) => rule.required().warning('Додайте alt-текст: опишіть, що на фото'),
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Адреса (slug)',
      description: 'Автоматично генерується з заголовка, але можна змінити вручну',
      validation: (rule) => rule.required(),
      options: {
        source: 'heroTitle',
        maxLength: 96,
        slugify,
        isUnique: (value, context) => context.defaultIsUnique(value, context),
      },
    }),
    // Основний контент
    defineField({
      name: 'content',
      type: 'array',
      title: 'Основний контент',
      description: 'Додайте контент статті: заголовки, параграфи, списки, зображення, таблиці',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Заголовок H2', value: 'h2'},
            {title: 'Заголовок H3', value: 'h3'},
            {title: 'Заголовок H4', value: 'h4'},
            {title: 'Звичайний текст', value: 'normal'},
          ],
          lists: [
            {title: 'Ненумерований список', value: 'bullet'},
            {title: 'Нумерований список', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Жирний', value: 'strong'},
              {title: 'Курсив', value: 'em'},
            ],
            annotations: [
              {
                name: 'internalLink',
                type: 'object',
                title: 'Внутрішнє посилання (сторінка сайту)',
                icon: DocumentTextIcon,
                description:
                  'Виділіть слово або фразу в тексті і оберіть сторінку сайту: послугу, статтю або проєкт. Адреса підставиться автоматично і не зламається, якщо slug зміниться.',
                fields: [
                  {
                    name: 'reference',
                    type: 'reference',
                    title: 'Сторінка',
                    to: [{type: 'page'}, {type: 'blogPost'}, {type: 'projectPage'}],
                    options: {disableNew: true},
                    validation: (rule) => rule.required(),
                  },
                  {
                    name: 'anchor',
                    type: 'string',
                    title: 'Якір (необовʼязково)',
                    description: 'Наприклад: pris. Посилання поведе на /сторінка#pris',
                  },
                  linkStyleField,
                ],
              },
              {
                name: 'link',
                type: 'object',
                title: 'Посилання за URL',
                icon: LinkIcon,
                description:
                  'Для зовнішніх сайтів або ручної адреси. Для сторінок цього сайту краще використовувати «Внутрішнє посилання».',
                fields: [
                  {
                    name: 'href',
                    type: 'string',
                    title: 'URL',
                    description:
                      'Зовнішнє: https://... Внутрішнє: відносна адреса, наприклад /byggeydelser/tag',
                    validation: (rule) => rule.required(),
                  },
                  {
                    name: 'blank',
                    type: 'boolean',
                    title: 'Відкривати в новій вкладці',
                    initialValue: false,
                  },
                  linkStyleField,
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          title: 'Зображення',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Альтернативний текст',
              description: 'Важливо для SEO та доступності',
              validation: (rule: Rule) => rule.required().warning('Додайте alt-текст: опишіть, що на фото'),
            },
          ],
        },
        {
          type: 'table',
          title: 'Таблиця',
        },
        {
          type: 'gallerySection',
          title: 'Галерея',
        },
      ],
    }),
    // FAQ секція
    defineField({
      name: 'faq',
      type: 'faqSection',
      title: 'FAQ секція',
    }),
    // SEO блок
    defineField({
      name: 'seo',
      type: 'seoSettings',
      title: 'SEO блок',
    }),
  ],
  preview: {
    select: {
      title: 'heroTitle',
      slug: 'slug.current',
      image: 'heroMobileImage',
    },
    prepare(selection) {
      const {title, slug, image} = selection
      return {
        title: title || 'Без назви',
        subtitle: slug ? `/${slug}` : 'Slug не налаштований',
        media: image,
      }
    },
  },
})
