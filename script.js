	const form=document.getElementById("form");
        form.addEventListener("submit",function(e){
        e.preventDefault();
        const username=document.getElementById("username").value;
        const email=document.getElementById("email").value;
        const password=document.getElementById("password").value;
        localStorage.setItem("username",username);
        localStorage.setItem("email",email);
        alert(username);
        window.location.href="home.html";});
