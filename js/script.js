const FAQs = [...document.getElementsByClassName("faq")];

for (let faq of FAQs) {
    const header = faq.children.item(0)
    const p = faq.children.item(1)

    const btn = document.createElement('i') 
    btn.className = "bi bi-arrow-right-circle d-inline-block px-1"
    header.appendChild(btn)
    
    header.addEventListener("click", () => {
        p.classList.toggle("hidden");
        btn.classList.toggle("rotate-90");
    })
}