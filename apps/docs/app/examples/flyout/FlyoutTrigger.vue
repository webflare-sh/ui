<template>
  <WfFlyoutRoot :open-on-hover="false">
    <template #trigger="{ open }">
      <WfButton :label="open ? 'Close details' : 'View details'" />
    </template>
    <template #dropdown>
      <WfFlyoutDropdown aria-label="Review details">
        <WfCardRoot :header="{ title: 'Review' }">
          <WfCardBody>
            <WfBadgeRoot
              color="success"
              label="Approved"
            />
          </WfCardBody>
        </WfCardRoot>
      </WfFlyoutDropdown>
    </template>
  </WfFlyoutRoot>
</template>
