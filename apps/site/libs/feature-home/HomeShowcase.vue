<script setup lang="ts">
import {
  SoneBadge,
  SoneBarChart,
  SoneButton,
  SoneCard,
  SoneCardContent,
  SoneCardHeader,
  SoneCardTitle,
  SoneField,
  SoneFieldLabel,
  SoneSwitch,
} from "@surface-one/vue";
import { ref } from "vue";

const VIEWS = [
  { key: "Mon", label: "Mon", value: 3120 },
  { key: "Tue", label: "Tue", value: 2840 },
  { key: "Wed", label: "Wed", value: 3910 },
  { key: "Thu", label: "Thu", value: 3550 },
  { key: "Fri", label: "Fri", value: 4280 },
  { key: "Sat", label: "Sat", value: 3760 },
  { key: "Sun", label: "Sun", value: 3220 },
];

const mentions = ref(true);
const replies = ref(true);
const digest = ref(false);
</script>

<template>
  <div class="board dots" lang="en">
    <SoneCard>
      <SoneCardHeader>
        <SoneCardTitle>Page views</SoneCardTitle>
        <SoneBadge variant="success">+12.4%</SoneBadge>
      </SoneCardHeader>
      <SoneCardContent>
        <SoneBarChart
          :data="VIEWS"
          aria-label="Page views over the last seven days"
        />
      </SoneCardContent>
    </SoneCard>
    <SoneCard>
      <SoneCardHeader
        ><SoneCardTitle>Notifications</SoneCardTitle></SoneCardHeader
      >
      <SoneCardContent class="switches">
        <div>
          <span id="show-mentions">Mentions</span
          ><SoneSwitch v-model="mentions" aria-labelledby="show-mentions" />
        </div>
        <div>
          <span id="show-replies">Replies</span
          ><SoneSwitch v-model="replies" aria-labelledby="show-replies" />
        </div>
        <div>
          <span id="show-digest">Weekly digest</span
          ><SoneSwitch v-model="digest" aria-labelledby="show-digest" />
        </div>
      </SoneCardContent>
    </SoneCard>
    <SoneCard>
      <SoneCardHeader><SoneCardTitle>Dimensions</SoneCardTitle></SoneCardHeader>
      <SoneCardContent class="fields">
        <SoneField>
          <SoneFieldLabel for="show-width">Width</SoneFieldLabel>
          <input id="show-width" type="text" value="100%" />
        </SoneField>
        <SoneField>
          <SoneFieldLabel for="show-height">Height</SoneFieldLabel>
          <input id="show-height" type="text" value="25px" />
        </SoneField>
        <SoneButton type="button" size="sm">Apply</SoneButton>
      </SoneCardContent>
    </SoneCard>
  </div>
</template>

<style scoped lang="scss">
.board {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr));
  gap: var(--space-5);
  align-items: center;
  padding: var(--space-7) var(--space-6);
  border: var(--border-width-thin) solid var(--border);
  border-radius: var(--radius-xl);
}

.switches,
.fields {
  display: grid;
  gap: var(--space-4);
}

.switches > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fields :deep(.btn) {
  justify-self: end;
}

@media (width < 760px) {
  .board {
    padding: var(--space-5) var(--space-3);
  }
}
</style>
