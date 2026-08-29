import { antdesignIcons } from './antdesign';
import { arcoIcons } from './arco';
import { heroiconsIcons } from './heroicons';
import { iconparkIcons } from './iconpark';
import { iconoirIcons } from './iconoir';
import { lucideIcons } from './lucide';
import { hugeiconsIcons } from './hugeicons';
import { mingcuteIcons } from './mingcute';
import { phosphorIcons } from './phosphor';
import { remixIcons } from './remix';
import { semiIcons } from './semi';
import { tablerIcons } from './tabler';
import { tdesignIcons } from './tdesign';
import { untitledIcons } from './untitled';

export const baseIcons = [
  ...lucideIcons,
  ...tablerIcons,
  ...remixIcons,
  ...phosphorIcons,
  ...mingcuteIcons,
  ...hugeiconsIcons,
  ...untitledIcons,
  ...iconparkIcons,
  ...tdesignIcons,
  ...antdesignIcons,
  ...semiIcons,
  ...arcoIcons,
  ...heroiconsIcons,
  ...iconoirIcons,
];

export async function loadMaterialIcons() {
  const { materialIcons } = await import('./material');

  return materialIcons;
}
