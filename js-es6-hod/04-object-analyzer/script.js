// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...

console.log("ENABLED SETTINGS:");
Object.entries(settings).forEach(([key, value]) => {
  if (value === true) {
    console.log(`${key}: ${value}`);
  }
});

const trueCount = Object.values(settings).filter(value => value === true).length;
console.log(`\nTOTAL ENABLED SETTINGS: ${trueCount}`);

const filteredEntries = Object.entries(settings).filter(([key, value]) => value === true);
console.log("\nFILTERED ENTRIES:");
console.log(filteredEntries);

const filteredSettings = Object.fromEntries(filteredEntries);
console.log("\nREBUILT FILTERED SETTINGS OBJECT:");
console.log(filteredSettings);
