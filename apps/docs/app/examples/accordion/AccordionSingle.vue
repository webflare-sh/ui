<template>
  <WfAccordionRoot
    type="single"
    size="lg"
    :items="[
      { id: 'access', title: 'Who can invite members?', content: 'Only project owners can send invitations.' },
      { id: 'expiry', title: 'When do invitations expire?', content: 'Unused invitations expire after seven days.' },
    ]"
  />
</template>
