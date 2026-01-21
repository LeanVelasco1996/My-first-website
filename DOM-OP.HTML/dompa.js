 let nav = document.getElementById('Nav')
 Nav = innerHTML= `
      
 `;
 
 
 let person=[
            { name: 'Lean', image: 'sass.jpg' },
            { name: 'Bobby', image: 'barbie.jpg' }

        ]
        function Login() {

            let modal1 = document.getElementById('Mark')
            let modal2 = document.getElementById('Nav');
            let currentUser = document.getElementById('currentUser');
            let inputEmail = document.getElementById('imput1').value;
            let inputPassword = document.getElementById('imput2').value;
            let profilePic = document.getElementById('profile-pic')
            

            if ('Lean' === inputEmail && "mamon" == inputPassword) {
                modal2.style.display = "block";
                modal1.style.display = "none";
                profilePic.src = person[0].image;
                currentUser.innerHTML = person[0].name;
            } else if ('bobby' === inputEmail && "amon" == inputPassword) {
                modal2.style.display = "block";
                modal1.style.display = "none";
                profilePic.src = person[1].image;
                currentUser.innerHTML = person[1].name;
            } else {
                alert('ERORRRFOEKUJIERKMNVJOJOFKFERJICRFJCI');
            }
        }
        function logout(){
            let login2 = document.getElementById('Mark');
            let acc = document.getElementById('nav');
            let out = document.getElementById('account-modal');

            acc.style.display = "none"
            login2.style.display = "block";
            inp1.value = "";
            inp2.value = "";
            out.style.display = "none";
            
        }
        function showLogout(){
            let out = document.getElementById('account-modal');
            out.style.display = "block";
        }