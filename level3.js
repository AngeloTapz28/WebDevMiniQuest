
let currentLvl = 1;
const maxLvl = 6;

    function levelUp() {
        if (currentLvl < maxLvl) {
        currentLvl++;

        const badge = document.getElementById('levelBadge');
        const message = document.getElementById('levelMessage');
        const btn = document.getElementById('levelBtn');

        badge.innerText = "Level " + currentLvl;
        message.innerText = "Current Progress: Level " + currentLvl;

        if (currentLvl === maxLvl) {
            btn.innerText = "You have reached max level";
            btn.classList.replace('btn-primary', 'btn-secondary');
            btn.disabled = true;
            badge.classList.replace('bg-success', 'bg-danger');
            
}
    }
        }
