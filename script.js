document.getElementById('generateBtn').addEventListener('click', generateCodes);

async function generateCodes() {
 const itemName = document.getElementById('itemName').value;
 const quantity = parseInt(document.getElementById('quantity').value);
 const resultArea = document.getElementById('resultArea');
 
 resultArea.innerHTML = '<p>Generating...</p>';
 resultArea.classList.remove('hidden');

 // Step 1: Fetch Store Items
 try {
 // Assuming the API endpoint is similar to:
 // https://luibara.store/api/items
 const itemsResponse = await fetch('https://luibara.store/api/items');
 if (!itemsResponse.ok) throw new Error('Failed to fetch store items');
 const items = await itemsResponse.json();
 
 // Find the item ID based on the name
 const targetItem = items.find(item => item.name.toLowerCase() === itemName.toLowerCase());

 if (!targetItem) {
 resultArea.innerHTML = '<p style="color: red;">Item not found. Try a different name or check the item ID.</p>';
 return;
 }

 const itemId = targetItem.id;

 // Step 2: Generate Codes Logic
 // We will simulate the claim code generation by creating random strings.
 // In a real scenario, you would need to intercept the browser network tab 
 // to see exactly how the code is formed (e.g., "LU-{random}-{timestamp}").
 
 const prefix = "LU-";
 const codes = [];

 for (let i = 0; i < quantity; i++) {
 // Generate a random string of 12 characters
 const randomString = Math.random().toString(36).substring(2, 14);
 const timestamp = new Date().getTime();
 const code = `${prefix}${randomString}-${itemId}`;
 codes.push(code);
 }

 // Step 3: Display Results
 let outputHtml = `<p>Generated ${quantity} codes for: <strong>${itemName}</strong></p><ul>`;
 codes.forEach(code => {
 outputHtml += `<li>${code}</li>`;
 });
 outputHtml += '</ul>';

 resultArea.innerHTML = outputHtml;

 } catch (error) {
 console.error(error);
 resultArea.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
 }
}
