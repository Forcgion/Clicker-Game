    let grass = document.querySelector(".grass-cost");
    let parsedGrass = parseFloat(grass.innerHTML);

    let gpcText = document.getElementById("gpc-text")
    let gpsText = document.getElementById("gps-text")

    let grassImgContainer = document.querySelector('.grass-img-container')

    let gpc = 1;

    let gps = 0;

    const upgrades = [
        {
            name: 'wooden-sword',
            cost: document.querySelector(".wooden-sword-cost"),
            parsedCost: parseFloat(document.querySelector(".wooden-sword-cost").innerHTML),
            increase: document.querySelector(".wsi"),
            parsedIncrease: parseFloat(document.querySelector(".wsi").innerHTML),
            level: document.querySelector(".ws-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.12
        },
        {
            name: 'wooden-shovel',
            cost: document.querySelector(".wooden-shovel-cost"),
            parsedCost: parseFloat(document.querySelector(".wooden-shovel-cost").innerHTML),
            increase: document.querySelector(".wvi"),
            parasedIncrease: parseFloat(document.querySelector(".wvi").innerHTML),
            level: document.querySelector(".wv-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.115
        },
        {
            name: 'wooden-pickaxe',
            cost: document.querySelector(".wooden-pickaxe-cost"),
            parsedCost: parseFloat(document.querySelector(".wooden-pickaxe-cost").innerHTML),
            increase: document.querySelector(".wpi"),
            parasedIncrease: parseFloat(document.querySelector(".wpi").innerHTML),
            level: document.querySelector(".wp-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.11
        },
        {
            name: 'wooden-axe',
            cost: document.querySelector(".wooden-axe-cost"),
            parsedCost: parseFloat(document.querySelector(".wooden-axe-cost").innerHTML),
            increase: document.querySelector(".wai"),
            parasedIncrease: parseFloat(document.querySelector(".wai").innerHTML),
            level: document.querySelector(".wa-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.10
        },
        {
            name: 'wooden-hoe',
            cost: document.querySelector(".wooden-hoe-cost"),
            parsedCost: parseFloat(document.querySelector(".wooden-hoe-cost").innerHTML),
            increase: document.querySelector(".whi"),
            parasedIncrease: parseFloat(document.querySelector(".whi").innerHTML),
            level: document.querySelector(".wh-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.09
        },
        {
            name: 'stone-sword',
            cost: document.querySelector(".stone-sword-cost"),
            parsedCost: parseFloat(document.querySelector(".stone-sword-cost").innerHTML),
            increase: document.querySelector(".ssi"),
            parasedIncrease: parseFloat(document.querySelector(".ssi").innerHTML),
            level: document.querySelector(".ss-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.09
        },
        {
            name: 'stone-shovel',
            cost: document.querySelector(".stone-shovel-cost"),
            parsedCost: parseFloat(document.querySelector(".stone-shovel-cost").innerHTML),
            increase: document.querySelector(".svi"),
            parasedIncrease: parseFloat(document.querySelector(".svi").innerHTML),
            level: document.querySelector(".sv-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.07
        },
        {
            name: 'stone-pickaxe',
            cost: document.querySelector(".stone-pickaxe-cost"),
            parsedCost: parseFloat(document.querySelector(".stone-pickaxe-cost").innerHTML),
            increase: document.querySelector(".spi"),
            parasedIncrease: parseFloat(document.querySelector(".spi").innerHTML),
            level: document.querySelector(".sp-level"),
            grassMultiplier: 1.025,
            costMultiplier: 1.06
        },
    ]

    function incrementGrass(event) {
        grass.innerHTML = Math.round(parsedGrass += gpc);

        const x = event.offsetX
        const y = event.offsetY

        const div = document.createElement('div')
        div.innerHTML = `+${Math.round(gpc)}`
        div.style.cssText = `color: white; position: absolute; top: ${y}px; left: ${x}px; font-size: 15px; pointer: none`
        grassImgContainer.appendChild(div)

        div.classList.add('fade-up')
        timeout(div)
    }

const timeout = (div) => {
    setTimeout(() => {
        div.remove()
    }, 800)
}

function buyUpgrade(upgrade) {
    const matchedUpgrade = upgrades.find((u) => u.name === upgrade);

    if (parsedGrass >= matchedUpgrade.parsedCost) {

        parsedGrass -= matchedUpgrade.parsedCost;
        grass.innerHTML = Math.round(parsedGrass);

        matchedUpgrade.level.innerHTML = parseInt(matchedUpgrade.level.innerHTML) + 1;

        matchedUpgrade.parsedIncrease = parseFloat(
            (matchedUpgrade.parsedIncrease * matchedUpgrade.grassMultiplier).toFixed(2)
        );
        matchedUpgrade.increase.innerHTML = matchedUpgrade.parsedIncrease;

        matchedUpgrade.parsedCost *= matchedUpgrade.costMultiplier;
        matchedUpgrade.cost.innerHTML = Math.round(matchedUpgrade.parsedCost);

        if (matchedUpgrade.name === 'wooden-sword') {
            gpc += matchedUpgrade.parsedIncrease;
        } else {
            gps += matchedUpgrade.parsedIncrease;
        }
    }
}

setInterval(() => {
    parsedGrass += gps/10
    grass.innerHTML = Math.round(parsedGrass)
    gpcText.innerHTML = Math.round(gpc)
    gpsText.innerHTML = Math.round(gps)
}, 100)