export function componentNameToIconName(componentName: string) {
  return componentName
    .replace(/^Icon/, '')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Za-z])(\d+)/g, '$1-$2')
    .replace(/(\d+)([A-Za-z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

export function iconNameToKeywords(iconName: string) {
  return iconName.split('-').filter(Boolean);
}
