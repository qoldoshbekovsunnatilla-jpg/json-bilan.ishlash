// fetch('https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=beng&api_key=REPLACE_ME')
//       .then(ok => ok.json())
//       .then(info => {
//         for (let i of info) {
//         document.querySelector(".ota").innerHTML += `
//                 <div class="card">
//             <img src="${i.url}" alt="">
//         </div>


//          `
        
//         }
//        })

//        .catch (() =>{
//         console.log("malumot kelmadi");
        
// } )



1
      




    fetch("https://randomuser.me/api/?results=5")
      .then(res => res.json())
      .then(info => {
        for (let user of info.results) {
          document.querySelector(".ota").innerHTML += `
            <div class="card">
              <img src="${user.picture.large}" alt="user image">
              <div class="info">
                <p><span>ID:</span> ${user.login.uuid}</p>
                <p><span>Ism:</span> ${user.name.first} ${user.name.last}</p>
                <p><span>Email:</span> ${user.email}</p>
                <p><span>Yosh:</span> ${user.dob.age} yosh</p>
                <p><span>Manzil:</span> ${user.location.city}, ${user.location.country}</p>
              </div>
            </div>
          `;
        }
      });






