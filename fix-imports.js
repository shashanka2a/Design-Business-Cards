const fs = require('fs');
const path = require('path');

function fixImportsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Fix @radix-ui imports with version tags
  content = content.replace(/@radix-ui\/react-([^@]+)@[\d.]+/g, '@radix-ui/react-$1');
  
  // Fix other versioned imports
  content = content.replace(/class-variance-authority@[\d.]+/g, 'class-variance-authority');
  content = content.replace(/clsx@[\d.]+/g, 'clsx');
  content = content.replace(/tailwind-merge@[\d.]+/g, 'tailwind-merge');
  
  fs.writeFileSync(filePath, content);
  console.log(`Fixed imports in ${filePath}`);
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      fixImportsInFile(filePath);
    }
  });
}

// Fix all files in the app directory
walkDir('./app');
