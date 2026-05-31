// --- Login Logic ---
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('username').value;
        
        if(user) {
            // In a real app, verify password on server. 
            // Here we just check if input exists.
            sessionStorage.setItem('clanUser', user);
            window.location.href = 'clan.html';
        }
    });
}

// --- Clan Dashboard Logic ---
const rosterList = document.getElementById('rosterList');

if (rosterList) {
    // Load data on startup
    loadRoster();

    // Add Member Function
    window.addMember = function() {
        const name = document.getElementById('newName').value;
        const rank = document.getElementById('newRank').value;
        const age = document.getElementById('newAge').value;
        const role = document.getElementById('newRole').value;

        if(name && age) {
            const member = { name, rank, age, role };
            saveMember(member);
            
            // Clear inputs
            document.getElementById('newName').value = '';
            document.getElementById('newAge').value = '';
            document.getElementById('newRole').value = '';
        } else {
            alert("Please enter Name and Age.");
        }
    }

    // Delete Member
    window.deleteMember = function(index) {
        let members = JSON.parse(localStorage.getItem('vantasixRoster'));
        members.splice(index, 1);
        localStorage.setItem('vantasixRoster', JSON.stringify(members));
        loadRoster();
    }

    // Logout
    window.logout = function() {
        sessionStorage.removeItem('clanUser');
        window.location.href = 'login.html';
    }

    // Check Security (Prevent entering without login)
    if(!sessionStorage.getItem('clanUser')) {
        window.location.href = 'login.html';
    }
}

// --- Helper Functions ---

function saveMember(member) {
    let members = JSON.parse(localStorage.getItem('vantasixRoster')) || [];
    members.push(member);
    localStorage.setItem('vantasixRoster', JSON.stringify(members));
    loadRoster();
}

function loadRoster() {
    let members = JSON.parse(localStorage.getItem('vantasixRoster')) || [];
    rosterList.innerHTML = '';

    if(members.length === 0) {
        rosterList.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#555;">NO OPERATIVES FOUND</td></tr>';
        return;
    }

    members.forEach((member, index) => {
        const row = `
            <tr>
                <td style="font-weight:bold; color:white;">${member.name}</td>
                <td>${member.rank}</td>
                <td>${member.age}</td>
                <td>${member.role}</td>
                <td><button class="delete-btn" onclick="deleteMember(${index})">REMOVE</button></td>
            </tr>
        `;
        rosterList.innerHTML += row;
    });
}