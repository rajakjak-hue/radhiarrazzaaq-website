import { siteAvailability } from '../../siteAvailability.mjs';

/** Draft entries only render while the gate `showDrafts` is on (preview). */
export const isVisible = ({ draft }: { draft: boolean }) => !draft || siteAvailability.showDrafts;
