const usdInput = document.getElementById('usdInput');
const lkrOutput = document.getElementById('lkrOutput');
const rateDisplay = document.getElementById('rateDisplay');

// ඔයාගේ අලුත් API Key එක මම මෙතනට දැම්මා 👇
const API_KEY = "6a000b4abf589de10e197432";

async function fetchLiveRates() {
    try {
        rateDisplay.textContent = "Loading live rates...";

        // අලුත් API එක හරහා Data අදිනවා
        const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`);
        const data = await response.json();
        
        // Data ආවේ සාර්ථකවද කියලා බලනවා
        if (data.result === "success") {
            const lkrRate = data.conversion_rates.LKR;

            // රේට් එක උඩින්ම පෙන්නනවා
            rateDisplay.textContent = `1 USD = ${lkrRate.toFixed(2)} LKR`;

            // Input එකේ ගාණක් ගහද්දිම ගණනය වෙනවා
            usdInput.addEventListener('input', () => {
                const usdValue = parseFloat(usdInput.value);
                
                if (!isNaN(usdValue)) {
                    const totalLKR = usdValue * lkrRate;
                    lkrOutput.textContent = "Rs. " + totalLKR.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                } else {
                    lkrOutput.textContent = "Rs. 0.00";
                }
            });
        } else {
            // API Key එක වැරදි නම්
            rateDisplay.textContent = "🔴 Invalid API Key!";
            rateDisplay.style.color = "#c0392b";
            rateDisplay.style.background = "#fadbd8";
        }

    } catch (error) {
        rateDisplay.textContent = "🔴 Error loading rates!";
        rateDisplay.style.color = "#c0392b";
        rateDisplay.style.background = "#fadbd8";
    }
}

fetchLiveRates();