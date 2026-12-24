import {
  SoneButton,
  SoneField,
  SoneFieldDescription,
  SoneFieldError,
  SoneFieldGroup,
  SoneFieldLabel,
  SoneFieldLegend,
  SoneFieldSet,
  SoneInputGroup,
  SoneInputGroupAddon,
  SoneInputGroupInput,
  SoneInputGroupText,
} from "@surface-one/react";

export default function InputDemo() {
  return (
    <SoneFieldGroup as="form" style={{ maxWidth: "26rem" }} onSubmit={(e) => e.preventDefault()}>
      <SoneField>
        <SoneFieldLabel htmlFor="demo-name">Display name</SoneFieldLabel>
        <input id="demo-name" type="text" placeholder="Alex Doe" />
        <SoneFieldDescription>Shown to people you share notes with.</SoneFieldDescription>
      </SoneField>
      <SoneField invalid>
        <SoneFieldLabel htmlFor="demo-site">Website</SoneFieldLabel>
        <SoneInputGroup>
          <SoneInputGroupAddon as="span"><SoneInputGroupText>https://</SoneInputGroupText></SoneInputGroupAddon>
          <SoneInputGroupInput id="demo-site" type="text" defaultValue="not a host" />
        </SoneInputGroup>
        <SoneFieldError>Enter a host name, such as example.com.</SoneFieldError>
      </SoneField>
      <SoneField>
        <SoneFieldLabel htmlFor="demo-quota">Storage limit</SoneFieldLabel>
        <SoneInputGroup>
          <SoneInputGroupInput id="demo-quota" type="number" defaultValue="20" />
          <SoneInputGroupAddon as="span" align="inline-end"><SoneInputGroupText>GB</SoneInputGroupText></SoneInputGroupAddon>
          <SoneInputGroupAddon as="span" align="inline-end">
            <SoneButton variant="ghost" size="xs" type="button">Reset</SoneButton>
          </SoneInputGroupAddon>
        </SoneInputGroup>
      </SoneField>
      <SoneFieldSet>
        <SoneFieldLegend variant="label">Notify me about</SoneFieldLegend>
        <SoneFieldGroup variant="choices">
          <SoneField orientation="horizontal">
            <input id="demo-mentions" type="checkbox" defaultChecked />
            <SoneFieldLabel htmlFor="demo-mentions">Mentions and replies</SoneFieldLabel>
          </SoneField>
          <SoneField orientation="horizontal">
            <input id="demo-digest" type="checkbox" />
            <SoneFieldLabel htmlFor="demo-digest">Weekly digest</SoneFieldLabel>
          </SoneField>
        </SoneFieldGroup>
      </SoneFieldSet>
      <SoneField>
        <SoneFieldLabel htmlFor="demo-remind">Remind me at</SoneFieldLabel>
        <input id="demo-remind" type="datetime-local" defaultValue="2026-09-27T09:30" />
      </SoneField>
      <SoneField>
        <SoneFieldLabel htmlFor="demo-bio">Bio</SoneFieldLabel>
        <textarea id="demo-bio" placeholder="A sentence or two about you." />
      </SoneField>
    </SoneFieldGroup>
  );
}
