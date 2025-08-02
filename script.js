function login() {
    document.getElementById("login-page").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadDashboard();
}

function loadDashboard() {
    fetch("https://intern-portal-backend-n5tr.onrender.com/api/intern") // Replace with your Render backend link
    .then(response => response.json())
    .then(data => {
        document.getElementById("intern-name").textContent = data.name;
        document.getElementById("referral-code").textContent = data.referralCode;
        document.getElementById("total-donations").textContent = data.donationsRaised;
        
        let rewardsList = document.getElementById("rewards-list");
        rewardsList.innerHTML = "";
        data.rewards.forEach(reward => {
            let li = document.createElement("li");
            li.textContent = reward;
            rewardsList.appendChild(li);
        });
    })
    .catch(error => console.error("Error:", error));
}
