// Add your API Gateway endpoint here
const API_ENDPOINT = "https://uibi474yb5.execute-api.us-east-1.amazonaws.com/prod";

// POST request to save student data
document.getElementById("savestudent").onclick = async function() {
    const studentData = {
        studentid: document.getElementById('studentid').value,
        name: document.getElementById('name').value,
        class: document.getElementById('class').value,
        age: document.getElementById('age').value
    };

    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(studentData)
        });

        if (response.ok) {
            const statusMsg = document.getElementById("studentSaved");
            statusMsg.innerText = "Student Data Saved successfully!";
            statusMsg.classList.add("text-green-600", "font-semibold");
            
            // Optional: Clear form inputs after saving
            document.getElementById('studentid').value = '';
            document.getElementById('name').value = '';
            document.getElementById('class').value = '';
            document.getElementById('age').value = '';
        } else {
            throw new Error("Failed to save");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error saving student data. Check console for details.");
    }
};

// GET request to retrieve all students
document.getElementById("getstudents").onclick = async function() {  
    try {
        const response = await fetch(API_ENDPOINT, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Depending on your API Gateway configuration, the response might be wrapped.
        // If API Gateway Proxy Integration is on, the body is usually stringified inside the response.
        const rawData = await response.json();
        
        // Safely parse the data whether it's coming back directly or inside a "body" property
        let studentArray = [];
        if (rawData.body) {
            studentArray = typeof rawData.body === 'string' ? JSON.parse(rawData.body) : rawData.body;
        } else {
            studentArray = rawData;
        }

        const tbody = document.querySelector('#studentTable tbody');
        tbody.innerHTML = ''; // Clear existing table rows

        // Loop through the data and append rows
        studentArray.forEach(data => {          
            const row = `
                <tr class="border-b border-gray-200 hover:bg-gray-50">
                    <td class="py-3 px-6 text-left whitespace-nowrap">${data.studentid}</td>
                    <td class="py-3 px-6 text-left">${data.name}</td>
                    <td class="py-3 px-6 text-left">${data.class}</td>
                    <td class="py-3 px-6 text-left">${data.age}</td>
                </tr>`;
            tbody.innerHTML += row;
        });

    } catch (error) {
        console.error("Error:", error);
        alert("Error retrieving student data. Check console for details.");
    }
};