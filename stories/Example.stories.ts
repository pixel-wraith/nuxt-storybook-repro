import type { Meta, StoryObj } from '@storybook/vue3'

import MyExample from './Example.vue'

const meta = {
  title: 'Example',
  component: MyExample,
  // This component will have an automatically generated docsPage entry: https://storybook.js.org/docs/vue/writing-docs/autodocs
  tags: ['autodocs'],

} satisfies Meta<typeof MyExample>

export default meta
type Story = StoryObj<typeof meta>

export const ExampleStory: Story = {
  args: {},
}