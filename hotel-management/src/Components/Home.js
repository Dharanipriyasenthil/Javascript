import "./Home.css"
function Home(){
    // const text=document.getElementById("magicText");

    // document.addEventListener("mousemove",(e) => {
    //     if(!text) return;
    //     const rect = text.getBoundingClientRect();
    //     const textX = rect.left + rect.width/2;
    //     const textY = rect.top + rect.height/2;
    //     const distX = (e.clientX - textX)/20;
    //     const distY = (e.clientY - textY)/20;

    //     text.style.transform = `translate(${distX}px, ${distY}px) rotate(${distX/2}deg)`;
    // });

    // document.addEventListener("mouseleave",()=>{
    //     if(text) text.style.transform = "translate(0,0) rotate(0)";
    // });

    return(
        <div className="home">
            <h1 id="magicText">Welcome to Luxury Hotel</h1>
            <p>The system managed exclusively by the manager</p>
            <p>Track employees, shifts, salaries and room availability</p>
        </div>
    );
}

export default Home;