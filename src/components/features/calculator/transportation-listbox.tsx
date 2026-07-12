import { Listbox, ListboxLabel, ListboxOption } from "@/components/base";
import { Transportation } from "@/types";

export function TransportationListbox({
  ...props
}: Omit<Parameters<typeof Listbox<Transportation>>[0], "children">) {
  return (
    <Listbox<Transportation> {...props}>
      <ListboxOption value={Transportation.Pubtrans}>
        <ListboxLabel>대중교통</ListboxLabel>
      </ListboxOption>
      <ListboxOption value={Transportation.Car} disabled>
        <ListboxLabel>자동차</ListboxLabel>
      </ListboxOption>
      <ListboxOption value={Transportation.Walk} disabled>
        <ListboxLabel>도보</ListboxLabel>
      </ListboxOption>
      <ListboxOption value={Transportation.Bike} disabled>
        <ListboxLabel>자전거</ListboxLabel>
      </ListboxOption>
    </Listbox>
  );
}
