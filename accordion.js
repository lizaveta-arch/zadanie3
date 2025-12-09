document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.accordion-tab');
    const continueBtn = document.getElementById('continue-btn');
    
    const visitedTabs = new Set();
    const totalTabs = 3;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            const isActive = this.classList.contains('active');
            
            if (isActive) {
                this.classList.remove('active');
            } else {
                this.classList.add('active');
                visitedTabs.add(tabId);
            }
            
            checkAllTabsVisited();
        });
    });
    
    function checkAllTabsVisited() {
        if (visitedTabs.size === totalTabs) {
            continueBtn.disabled = false;
        }
    }
});