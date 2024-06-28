import { MapPinIcon } from "@heroicons/react/24/outline";

import {
  Button,
  Combobox,
  ComboboxDescription,
  ComboboxLabel,
  ComboboxOption,
  ComboboxTag,
  Field,
  Fieldset,
  Heading,
  Input,
  Label,
  Listbox,
  ListboxLabel,
  ListboxOption,
} from "@/components";

export default function Calculate() {
  return (
    <main className="flex flex-col gap-8">
      <Heading>몇시까지 가야하나요?</Heading>
      <Fieldset className="flex flex-col gap-6">
        <Field>
          <Label>교통수단</Label>
          <Listbox name="transportation">
            <ListboxOption value="pubtrans">
              <ListboxLabel>대중교통</ListboxLabel>
            </ListboxOption>
            <ListboxOption value="car">
              <ListboxLabel>자동차</ListboxLabel>
            </ListboxOption>
            <ListboxOption value="walk">
              <ListboxLabel>도보</ListboxLabel>
            </ListboxOption>
            <ListboxOption value="bike">
              <ListboxLabel>자전거</ListboxLabel>
            </ListboxOption>
          </Listbox>
        </Field>
        <Field>
          <Label>출발지</Label>
          <Combobox>
            <ComboboxOption value="어성일식">
              <MapPinIcon />
              <ComboboxLabel>어성일식</ComboboxLabel>
              <ComboboxDescription>
                서울 강남구 언주로 843 2층
              </ComboboxDescription>
              <ComboboxTag>일식당</ComboboxTag>
            </ComboboxOption>
            <ComboboxOption value="어성횟집">
              <MapPinIcon />
              <ComboboxLabel>어성횟집</ComboboxLabel>
              <ComboboxDescription>
                서울 강남구 언주로 843 3층
              </ComboboxDescription>
              <ComboboxTag>횟집</ComboboxTag>
            </ComboboxOption>
          </Combobox>
        </Field>
        <Field>
          <Label>도착지</Label>
          <Combobox>
            <ComboboxOption value="어성일식">
              <MapPinIcon />
              <ComboboxLabel>어성일식</ComboboxLabel>
              <ComboboxDescription>
                서울 강남구 언주로 843 2층
              </ComboboxDescription>
              <ComboboxTag>일식당</ComboboxTag>
            </ComboboxOption>
            <ComboboxOption value="어성횟집">
              <MapPinIcon />
              <ComboboxLabel>어성횟집</ComboboxLabel>
              <ComboboxDescription>
                서울 강남구 언주로 843 3층
              </ComboboxDescription>
              <ComboboxTag>횟집</ComboboxTag>
            </ComboboxOption>
          </Combobox>
        </Field>
        <Field>
          <Label>도착 시간</Label>
          <Input type="time" />
        </Field>
      </Fieldset>
      <div className="fixed inset-x-0 bottom-8 px-6">
        <Button className="w-full" color="purple">
          확인
        </Button>
      </div>
    </main>
  );
}
