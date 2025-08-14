//   export function Homescript(){
  
//   let menuIcon = document.querySelector('#menu-icon')
// let navbar = document.querySelector('.navbar')
// let sections = document.querySelectorAll('section')
// let navLinks = document.querySelectorAll('header nav a')

// window.onscroll = ()=>{
//     sections.forEach(sec=>{
//         let top= window.scrollY;
//         let offset = sec.offsetTop-150;
//         let height = sec.offsetHeight;
//         let id = sec.getAttribute('id');

//         if(top >= offset && top < offset + height){
//            navLinks.forEach(links => {
//             links.classList.remove('active')
//             document.querySelector('header nav a [href*=' + id + ']').classList.add('active')
//            }) 
//         }
//     })
// }
//     menuIcon.onclick=()=>{
//         menuIcon.classList.toggle('bx-x');
//         navbar.classList.toggle('active');
        
//     }
//     }


export function Homescript() {
  const menuIcon = document.querySelector('#menu-icon');
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('header nav a');

  // ✅ Safe toggle for mobile menu
  if (menuIcon && navbar) {
    menuIcon.onclick = () => {
      menuIcon.classList.toggle('bx-x');
      navbar.classList.toggle('active');
    };
  }

  // ✅ Scroll event
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach((sec) => {
      const offset = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollY >= offset && scrollY < offset + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
        });

        const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  });
}
