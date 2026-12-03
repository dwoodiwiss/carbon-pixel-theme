import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '@carbon/react';
import { ArrowRight } from '@carbon/icons-react';

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  args: { children: 'View deployment', href: '#' },
};
export default meta;
type Story = StoryObj<typeof Link>;

export const Playground: Story = {};

export const Variants: Story = {
  tags: ['visual'],
  render: () => (
    <div className="story-stack">
      <div className="story-row">
        <Link href="#">Standalone link</Link>
        <Link href="#" renderIcon={ArrowRight}>With icon</Link>
        <Link href="#" size="lg">Large link</Link>
        <Link href="#" size="sm">Small link</Link>
        <Link href="#" disabled>Disabled link</Link>
      </div>
      <p style={{ maxWidth: '32rem', lineHeight: 1.5 }}>
        Paragraph text with an <Link href="#" inline>inline link</Link> that keeps its underline, and a{' '}
        <Link href="#" inline visited>visited inline link</Link> after it.
      </p>
    </div>
  ),
};
