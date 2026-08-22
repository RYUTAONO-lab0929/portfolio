import { defineField, defineType } from 'sanity';

export const profile = defineType({
  name: 'profile',
  title: 'Profile / プロフィール',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: '名前', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: '肩書き', type: 'string' }),
    defineField({ name: 'statement', title: '短いステートメント', type: 'text', rows: 4 }),
    defineField({ name: 'shortBio', title: 'プロフィール本文', type: 'text', rows: 8 }),
    defineField({ name: 'portrait', title: 'プロフィール画像', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'email', title: 'メールアドレス', type: 'email' }),
    defineField({ name: 'location', title: '活動拠点', type: 'string' }),
    defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
    defineField({ name: 'soundcloud', title: 'SoundCloud URL', type: 'url' }),
    defineField({ name: 'cvFile', title: 'CV（PDF）', type: 'file', options: { accept: '.pdf' } })
  ],
  preview: { select: { title: 'name', subtitle: 'role', media: 'portrait' } }
});
