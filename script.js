// Detect current page
const page = window.location.pathname.split("/").pop().replace(".html","") || "index"

const menuLinks = document.querySelectorAll(".menu a")

menuLinks.forEach(link=>{
    if(link.getAttribute("href").includes(page)){
        link.classList.add("active")
    }
})


// LEAGUE SYSTEM

const leagueButtons = document.querySelectorAll(".league")

let currentLeague = localStorage.getItem("league") || "rpl"

function activateLeague(league){

localStorage.setItem("league", league)

leagueButtons.forEach(btn=>{
btn.classList.remove("active")

if(btn.dataset.league === league){
btn.classList.add("active")
}
})

document.querySelectorAll(".league-content").forEach(section=>{
section.classList.remove("active")
})

const pageName = page === "index" ? "fixtures" : page

const target = document.getElementById(`${pageName}-${league}`)

if(target){
target.classList.add("active")
}

}

leagueButtons.forEach(btn=>{
btn.addEventListener("click",()=>{
activateLeague(btn.dataset.league)
})
})

activateLeague(currentLeague)