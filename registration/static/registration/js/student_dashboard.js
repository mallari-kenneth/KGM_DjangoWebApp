async function loadStudents() {
    const status = document.getElementById("status");
    const tableBody = document.getElementById("student-table-body");

    try {
        const response = await fetch("/api/students/");

        if (response.status === 401) {
            status.textContent = "Authentication required. Please log in.";
            return;
        }

        if (!response.ok) {
            throw new Error("Failed to load students.");
        }

        const data = await response.json();

        tableBody.innerHTML = "";

        if (data.students.length === 0) {
            status.textContent = "No Student records found.";
            return;
        }

        status.textContent = "";

        data.students.forEach(function(student) {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.student_name}</td>
                <td>${student.program}</td>
                <td>${student.year_level}</td>
                <td>${student.email}</td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        status.textContent = "Failed to load students.";
    }
}

loadStudents();