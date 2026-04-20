document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const rollNumber = document.getElementById('rollNumber').value;
    const password = document.getElementById('password').value;
    
    // Demo validation - in real system, check against database
    if (rollNumber === '2024001' && password === 'student123') {
        // Store student data in localStorage
        const studentData = {
            rollNumber: '2024001',
            name: 'Rahul Sharma',
            class: '10th Grade',
            section: 'A',
            fatherName: 'Mr. Suresh Sharma',
            motherName: 'Mrs. Meena Sharma',
            contact: '9876543210'
        };
        localStorage.setItem('studentData', JSON.stringify(studentData));
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid credentials! Use Roll No: 2024001, Password: student123');
    }
});