import { defineField, defineType } from 'sanity';

export const activity = defineType({
  name: 'activity',
  title: 'Activities / 活動',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'タイトル', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'year', title: '年', type: 'number', validation: (rule) => rule.required().min(1900).max(2100) }),
    defineField({
      name: 'type',
      title: '種別',
      type: 'string',
      options: {
        list: [
          { title: '個展', value: 'solo' },
          { title: 'グループ展', value: 'group' },
          { title: 'パフォーマンス', value: 'performance' },
          { title: 'レジデンシー', value: 'residency' },
          { title: 'トーク / 講演', value: 'talk' },
          { title: 'その他', value: 'other' }
        ]
      }
    }),
    defineField({ name: 'venue', title: '会場・主催', type: 'string' }),
    defineField({ name: 'location', title: '場所', type: 'string' }),
    defineField({ name: 'excerpt', title: '短い紹介文', type: 'text', rows: 2, validation: (rule) => rule.max(180) }),
    defineField({ name: 'url', title: '関連リンク', type: 'url' }),
    defineField({ name: 'featured', title: 'トップページに表示', type: 'boolean', initialValue: false })
  ],
  orderings: [{ title: '年（新しい順）', name: 'yearDesc', by: [{ field: 'year', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', subtitle: 'year', venue: 'venue' },
    prepare: ({ title, subtitle, venue }) => ({
      title,
      subtitle: [subtitle, venue].filter(Boolean).join(' · ')
    })
  }
});
