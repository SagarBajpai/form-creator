import fs from "fs";
import path from "path";

const fieldName = process.argv[2];

if (!fieldName) {
  console.error("❌ Please provide a field name.");
  console.error("Usage: npm run generate-field Rating");
  process.exit(1);
}

const fieldsRoot = path.resolve("src/fields");
const fieldFolder = path.join(fieldsRoot, fieldName);

if (fs.existsSync(fieldFolder)) {
  console.error(`❌ Field "${fieldName}" already exists.`);
  process.exit(1);
}

fs.mkdirSync(fieldFolder, {
  recursive: true,
});

const fieldType = fieldName.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase();

const camelDefinition =
  fieldName.charAt(0).toLowerCase() + fieldName.slice(1) + "Definition";

const typesTemplate = `import type { BaseField } from "../../types/field.types";

export interface ${fieldName}Field extends BaseField {
  type: "${fieldType}";
}
`;

const rendererTemplate = `import type { FieldRendererProps } from "../../types/field.types";
import type { ${fieldName}Field } from "./types";

export const Renderer = ({
  field,
}: FieldRendererProps<${fieldName}Field>) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
      </label>
    </div>
  );
};
`;

const settingsTemplate = `import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { ${fieldName}Field } from "./types";

type SettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: ${fieldName}Field;
};

export const Settings = ({
  field,
  onUpdateField,
}: SettingsProps) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        Label
      </label>

      <input
        value={field.label}
        onChange={(event) => {
          onUpdateField(field.id, {
            label: event.target.value,
          });
        }}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
    </div>
  );
};
`;

const definitionTemplate = `import { nanoid } from "nanoid";

import { Renderer } from "./Renderer";
import { Settings } from "./Settings";

export const ${camelDefinition} = {
  type: "${fieldType}",

  createDefaultField() {
    return {
      id: nanoid(),
      key: "",

      type: "${fieldType}",

      label: "Untitled ${fieldName} Field",

      order: 0,
    };
  },

  Renderer,
  Settings,
};
`;

const indexTemplate = `export * from "./Renderer";
export * from "./Settings";
export * from "./definition";
export * from "./types";
`;

fs.writeFileSync(path.join(fieldFolder, "types.ts"), typesTemplate);

fs.writeFileSync(path.join(fieldFolder, "Renderer.tsx"), rendererTemplate);

fs.writeFileSync(path.join(fieldFolder, "Settings.tsx"), settingsTemplate);

fs.writeFileSync(path.join(fieldFolder, "definition.ts"), definitionTemplate);

fs.writeFileSync(path.join(fieldFolder, "index.ts"), indexTemplate);

console.log(`
✅ Successfully generated field

src/fields/${fieldName}
├── Renderer.tsx
├── Settings.tsx
├── definition.ts
├── types.ts
└── index.ts

Next steps:

1. Register ${camelDefinition} in fieldRegistry.ts

2. Add metadata entry

${fieldType}: {
  label: "${fieldName}",
  icon: Type,
}
`);
