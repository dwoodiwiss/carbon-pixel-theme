import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Select, SelectItem, SelectItemGroup, Slider, FileUploader, FileUploaderDropContainer, FileUploaderItem,
  Form, FormGroup, Stack, TextInput, Button, FluidForm, Toggle,
} from '@carbon/react';
import { FluidTextInput, FluidTextArea, FluidSelect, FluidNumberInput } from '@carbon/react';

const meta: Meta = { title: 'Components/Form controls' };
export default meta;
type Story = StoryObj;


export const SelectField: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <Select id="sel-1" labelText="Region" defaultValue="eu-de" helperText="Where new replicas start">
        <SelectItemGroup label="Americas">
          <SelectItem value="us-south" text="us-south" />
          <SelectItem value="us-east" text="us-east" />
        </SelectItemGroup>
        <SelectItemGroup label="Europe">
          <SelectItem value="eu-de" text="eu-de" />
          <SelectItem value="eu-gb" text="eu-gb" />
        </SelectItemGroup>
      </Select>
      <Select id="sel-2" labelText="Region" invalid invalidText="Pick a region">
        <SelectItem value="" text="Choose" />
      </Select>
      <Select id="sel-3" labelText="Inline" inline defaultValue="a">
        <SelectItem value="a" text="Last 24 hours" />
      </Select>
    </Stack>
  ),
};

export const SliderField: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={7} className="story-stack">
      <Slider id="sl-1" labelText="Canary traffic (%)" min={0} max={100} step={5} value={25} />
      <Slider id="sl-2" labelText="Disabled" min={0} max={10} value={6} disabled />
      <Slider id="sl-3" labelText="Range" min={0} max={100} value={20} unstable_valueUpper={70} />
    </Stack>
  ),
};

export const FileUpload: Story = {
  tags: ['visual'],
  render: () => (
    <Stack gap={6} className="story-stack">
      <FileUploader labelTitle="Upload config" labelDescription="Max 1 MB. Only .yaml files." buttonLabel="Add file" filenameStatus="edit" accept={['.yaml']} />
      <FileUploaderDropContainer labelText="Drag and drop files here or click to upload" accept={['.yaml']} />
      <div>
        <FileUploaderItem name="deploy.yaml" status="edit" />
        <FileUploaderItem name="canary.yaml" status="complete" />
        <FileUploaderItem name="broken.yaml" status="edit" invalid errorSubject="File is too large" errorBody="Max 1 MB" />
      </div>
    </Stack>
  ),
};

export const FormLayout: Story = {
  tags: ['visual'],
  render: () => (
    <Form aria-label="Release form" className="story-stack">
      <Stack gap={6}>
        <FormGroup legendText="Release">
          <Stack gap={5}>
            <TextInput id="fm-1" labelText="Version" defaultValue="v2.15.0" />
            <Toggle id="fm-2" labelText="Canary first" defaultToggled />
          </Stack>
        </FormGroup>
        <Button type="submit">Create release</Button>
      </Stack>
    </Form>
  ),
};

export const Fluid: Story = {
  tags: ['visual'],
  render: () => (
    <FluidForm aria-label="Fluid form" className="story-stack">
      <FluidTextInput id="fl-1" labelText="Service name" defaultValue="payments-api" />
      <FluidNumberInput id="fl-2" label="Replicas" defaultValue={3} />
      <FluidSelect id="fl-3" labelText="Region" defaultValue="eu-de">
        <SelectItem value="eu-de" text="eu-de" />
      </FluidSelect>
      <FluidTextArea id="fl-4" labelText="Notes" defaultValue="Ship after the freeze." />
      <FluidTextInput id="fl-5" labelText="Owner" invalid invalidText="Required" />
    </FluidForm>
  ),
};
