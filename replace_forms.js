const fs = require('fs');
const path = require('path');

function getFiles(dir, files = []) {
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getFiles(filePath, files);
        } else {
            files.push(filePath);
        }
    }
    return files;
}

const contactForms = getFiles('src/components/projects').filter(f => f.endsWith('ContactForm.tsx'));
const cta = path.join('src', 'components', 'features', 'cta', 'CTASection.tsx');
const files = [...contactForms, cta];

for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace('import { supabase } from "@/integrations/supabase/client";', 'import { mockDb } from "@/lib/mockDb";');

    const insertPattern = /const\s+\{\s*error\s*\}\s*=\s*await\s+supabase\s*\.from\("form_submissions"\)\s*\.insert\(\{\s*form_source:\s*"([^"]+)",\s*name:\s*formData\.name,\s*email:\s*formData\.email,\s*phone:\s*formData\.phone,\s*message:\s*formData\.message,?\s*\}\);/g;

    content = content.replace(insertPattern, (match, source) => {
        return `const { error } = await mockDb.createLead({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          form_source: "${source}",
        } as any);`;
    });

    fs.writeFileSync(file, content);
    console.log('Updated ' + file);
}
