import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, DatePickerInput, TimePicker, TimePickerSelect, SelectItem, Stack } from '@carbon/react';
import { clickFirst } from './support/play';

const meta: Meta = { title: 'Components/Date and time pickers' };
export default meta;
type Story = StoryObj;

export const CalendarOpen: Story = {
  tags: ['visual'],
  render: () => (
    <div style={{ minHeight: 420 }}>
      <DatePicker datePickerType="single" value="2026-12-03" dateFormat="Y-m-d">
        <DatePickerInput id="dp-1" labelText="Release date" placeholder="yyyy-mm-dd" />
      </DatePicker>
    </div>
  ),
  play: async ({ canvasElement }) => clickFirst(canvasElement, '#dp-1'),
};

export const Fields: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6}>
      <DatePicker datePickerType="range" dateFormat="Y-m-d" value={['2026-12-01', '2026-12-07']}>
        <DatePickerInput id="dp-2" labelText="From" placeholder="yyyy-mm-dd" />
        <DatePickerInput id="dp-3" labelText="To" placeholder="yyyy-mm-dd" />
      </DatePicker>
      <DatePicker datePickerType="simple">
        <DatePickerInput id="dp-4" labelText="Simple" placeholder="mm/dd/yyyy" invalid invalidText="Use mm/dd/yyyy" />
      </DatePicker>
      <TimePicker id="tp-1" labelText="Start time" defaultValue="09:30">
        <TimePickerSelect id="tp-1a" defaultValue="AM">
          <SelectItem value="AM" text="AM" />
          <SelectItem value="PM" text="PM" />
        </TimePickerSelect>
        <TimePickerSelect id="tp-1b" defaultValue="UTC">
          <SelectItem value="UTC" text="UTC" />
        </TimePickerSelect>
      </TimePicker>
    </Stack>
  ),
};
