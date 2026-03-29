// Updated match.js with matchLead function

const fs = require('fs');

// Sample data from Brian
const contractors = [{ name: 'Lawn Pros', location: 5 }];

// Load scraped data (or use sample if no file)
let data;
try {
  data = JSON.parse(fs.readFileSync('scraped_data.json', 'utf8'));
} catch (e) {
  data = [];  // Empty if error
}

// Function to match a single lead against contractors
function matchLead(lead, contractors) {
  let score = 0;
  contractors.forEach(con => {
    if (lead.name && lead.name.toLowerCase().includes(con.name.toLowerCase())) score += 10;
    if (lead.location && lead.location === con.location) score += 5;
  });
  return { lead, score, matched: score > 0 };
}

// Example test lead
const testLead = { name: 'Lawn Pros Job', location: 5 };

// Test the function
console.log(matchLead(testLead, contractors));

// Full matching for all data
const matches = data.map(lead => matchLead(lead, contractors)).filter(m => m.matched);
fs.writeFileSync('matched_leads.json', JSON.stringify(matches, null, 2));
console.log(`Found ${matches.length} matches.`);