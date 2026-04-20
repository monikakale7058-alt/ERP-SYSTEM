// Check login status
if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'index.html';
}

// Load student data
const studentData = JSON.parse(localStorage.getItem('studentData'));
document.getElementById('studentName').textContent = `Welcome, ${studentData.name}!`;
document.getElementById('profileName').textContent = studentData.name;
document.getElementById('profileRoll').textContent = studentData.rollNumber;
document.getElementById('profileClass').textContent = studentData.class;
document.getElementById('profileSection').textContent = studentData.section;
document.getElementById('profileFather').textContent = studentData.fatherName;
document.getElementById('profileMother').textContent = studentData.motherName;
document.getElementById('profileContact').textContent = studentData.contact;

// Navigation
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navBtns.forEach(btn => {
    if (btn.id !== 'logoutBtn') {
        btn.addEventListener('click', () => {
            const sectionId = btn.getAttribute('data-section');
            
            // Update active button
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show active section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === sectionId) {
                    section.classList.add('active');
                }
            });
        });
    }
});

// Load assignments
const assignments = [
    { title: 'Math Assignment - Algebra', description: 'Solve 10 algebraic equations', dueDate: '2026-04-25', status: 'pending' },
    { title: 'Science Project', description: 'Make a model of solar system', dueDate: '2026-04-30', status: 'pending' },
    { title: 'English Essay', description: 'Write essay on "Importance of Education"', dueDate: '2026-04-20', status: 'submitted' }
];

const assignmentList = document.getElementById('assignmentList');
assignments.forEach(assignment => {
    const div = document.createElement('div');
    div.className = 'assignment-card';
    div.innerHTML = `
        <h3>${assignment.title}</h3>
        <p>${assignment.description}</p>
        <p class="due-date">Due: ${assignment.dueDate} | Status: ${assignment.status}</p>
        ${assignment.status === 'pending' ? '<button onclick="uploadAssignment()" style="width: auto; margin-top: 10px;">Upload</button>' : ''}
    `;
    assignmentList.appendChild(div);
});

// Update date and time
function updateDateTime() {
    const now = new Date();
    const dateTimeString = now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    document.getElementById('dateTime').textContent = dateTimeString;
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('studentData');
    window.location.href = 'index.html';
});

// Upload function
window.uploadAssignment = function() {
    alert('Assignment upload feature - In rural context, this would allow file upload even on slow internet');
};