import { defineField, defineType } from 'sanity';

export const work = defineType({
  name: 'work',
  title: 'Works / 作品',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: '作品名', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      title: 'URL用スラッグ',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required()
    }),
    defineField({ name: 'year', title: '制作年', type: 'number', validation: (rule) => rule.required().min(1900).max(2100) }),
    defineField({ name: 'medium', title: '素材・形式', type: 'string' }),
    defineField({ name: 'dimensions', title: 'サイズ・時間', type: 'string' }),
    defineField({ name: 'excerpt', title: '短い紹介文', type: 'text', rows: 3, validation: (rule) => rule.max(180) }),
    defineField({
      name: 'description',
      title: '作品説明',
      type: 'array',
      of: [{ type: 'block' }]
    }),
    defineField({
      name: 'coverImage',
      title: 'メイン画像',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: '画像の説明', type: 'string' })],
      validation: (rule) => rule.required()
    }),
    defineField({
      name: 'gallery',
      title: '追加画像',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }]
    }),
    defineField({ name: 'videoUrl', title: '動画リンク（Vimeo / YouTube）', type: 'url' }),
    defineField({ name: 'audioUrl', title: '音声リンク（SoundCloudなど）', type: 'url' }),
    defineField({ name: 'featured', title: 'トップページに表示', type: 'boolean', initialValue: false })
  ],
  orderings: [{ title: '制作年（新しい順）', name: 'yearDesc', by: [{ field: 'year', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', subtitle: 'year', media: 'coverImage' },
    prepare: ({ title, subtitle, media }) => ({ title, subtitle: subtitle ? String(subtitle) : '', media })
  }
});
