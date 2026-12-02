import type { ThemeColors } from '../color-studio.types';
import ColorPickerField from './ColorPickerField';

interface ColorSettingsProps {
  colors: ThemeColors;
  onColorChange: (key: keyof ThemeColors, value: string) => void;
}

const COLOR_GROUPS: {
  title: string;
  description: string;
  fields: {
    key: keyof ThemeColors;
    label: string;
  }[];
}[] = [
  {
    title: 'Brand Colors',
    description: 'Your main brand identity colors.',
    fields: [
      { key: 'primary', label: 'Primary Color' },
      { key: 'secondary', label: 'Secondary Color' },
    ],
  },
  {
    title: 'Background Colors',
    description: 'Page and component backgrounds.',
    fields: [
      { key: 'background', label: 'Main Background' },
      { key: 'surface', label: 'Surface / Card Background' },
    ],
  },
  {
    title: 'Text & Borders',
    description: 'Text hierarchy and element borders.',
    fields: [
      { key: 'text', label: 'Main Text' },
      { key: 'mutedText', label: 'Muted Text' },
      { key: 'border', label: 'Border Color' },
    ],
  },
  {
    title: 'Status Colors',
    description: 'Feedback and status indicators.',
    fields: [
      { key: 'success', label: 'Success' },
      { key: 'warning', label: 'Warning' },
      { key: 'danger', label: 'Danger / Error' },
    ],
  },
];

export default function ColorSettings({
  colors,
  onColorChange,
}: ColorSettingsProps) {
  return (
    <div className="space-y-6">
      {COLOR_GROUPS.map((group) => (
        <section key={group.title} className="space-y-3">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-text">{group.title}</h3>

            <p className="text-xs text-text-secondary">{group.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.fields.map((field) => (
              <ColorPickerField
                key={field.key}
                label={field.label}
                value={colors[field.key]}
                onChange={(value) => onColorChange(field.key, value)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
