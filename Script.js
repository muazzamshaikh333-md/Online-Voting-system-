let votes = JSON.parse(localStorage.getItem("votes")) || [0, 0, 0];

const parties = [
    "BJP",
    "Congress",
    "Rashtrawadi"
];

function login() {

    let voterId = document.getElementById("voterId").value.trim();

    if (voterId === "") {
        alert("Please Enter Voter ID");
        return;
    }

    if (localStorage.getItem("vote_" + voterId)) {
        alert("You have already voted.");
        return;
    }

    localStorage.setItem("currentVoter", voterId);

    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("votingBox").classList.remove("hidden");

    updateResult();
}

function vote(index) {

    let voter = localStorage.getItem("currentVoter");

    if (!voter) {
        alert("Login First");
        return;
    }

    if (localStorage.getItem("vote_" + voter)) {
        alert("You have already voted.");
        return;
    }

    votes[index]++;

    localStorage.setItem("votes", JSON.stringify(votes));

    localStorage.setItem("vote_" + voter, "done");

    alert("✅ Vote Submitted Successfully");

    updateResult();

    disableButtons();

}

function updateResult() {

    document.getElementById("vote0").innerText = votes[0];
    document.getElementById("vote1").innerText = votes[1];
    document.getElementById("vote2").innerText = votes[2];

    let total = votes[0] + votes[1] + votes[2];

    if (total === 0) total = 1;

    document.getElementById("bar0").style.width = (votes[0] / total) * 100 + "%";
    document.getElementById("bar1").style.width = (votes[1] / total) * 100 + "%";
    document.getElementById("bar2").style.width = (votes[2] / total) * 100 + "%";

    let maxVote = Math.max(...votes);
    let winnerIndex = votes.indexOf(maxVote);

    if (maxVote === 0) {

        document.getElementById("winner").innerHTML =
        "🏆 Winner Will Be Displayed Here";

    } else {

        document.getElementById("winner").innerHTML =
        "🏆 Current Winner : " + parties[winnerIndex];

    }

}

function disableButtons() {

    let buttons = document.querySelectorAll(".candidate button");

    buttons.forEach(btn => {

        btn.disabled = true;

        btn.style.background = "#777";

        btn.style.cursor = "not-allowed";

    });

}

window.onload = function () {

    updateResult();

};
