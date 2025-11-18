export type TabName = 'catalog' | 'events' | 'info' | 'profile';

export const tabIcons: Record<TabName, { active: string; inactive: string }> = {
    catalog: { active: 'bag', inactive: 'bag-outline' },
    events: { active: 'calendar', inactive: 'calendar-outline' },
    info: { active: 'information-circle', inactive: 'information-circle-outline' },
    profile: { active: 'person', inactive: 'person-outline' },
};

/**
 * Helper to return the correct tab icon string.
 */
export function getIconName(tab: TabName, focused: boolean): string {
    return tabIcons[tab][focused ? 'active' : 'inactive'];
}
