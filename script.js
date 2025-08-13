
//tabPanel = all tabs content
const contentDiv = Array.from(document.querySelectorAll(".contentDiv > div"));
const tabs = Array.from(document.querySelectorAll(".tabs"));

//tabs = my steps
const steps = Array.from(document.querySelectorAll(".step"));

//tabcontainer = mySection
const tabsContainer = document.querySelector(".tab-container");

contentDiv.forEach((tab, index) => {
    if(index>0) tab.setAttribute("hidden","");
});

const switchTab = (event) => {
    //find the clicked tab
    const clickedStep = event.target.closest('li');
    if(!clickedStep) return;

    //remove the 'active' class from all tabs(steps)
    steps.forEach((step) => step.classList.remove('active'));
    tabs.forEach((tab) => tab.classList.remove('active'));

    //add the 'active' class to the clicked tab(step)
    clickedStep.classList.add('active');

    //get the assosiated panel for the clicked tab(step)
    const activeContentId = clickedStep.children[0].getAttribute('href');
    const activeContent = document.querySelector(activeContentId);
    // console.log(activeContent)

    //hide all the tab(step) panels
    contentDiv.forEach((panel)=>{
        panel.setAttribute('hidden',"");
    });

    //show the panel associated with the clicked tab(step)
    activeContent.removeAttribute("hidden","");
    activeContent.classList.add('active');
}

tabsContainer.addEventListener('click', switchTab);