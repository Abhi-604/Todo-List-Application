// import React from 'react'

// const Footer = () => {
//   return (
//     <div>
//       footer works!
//     </div>
//   )
// }

// export default Footer


import React from 'react'

const Footer=()=> {
  let footerStyle={
    position:"relative",
    top:"15vh",
    width: "100%",
    Text:"centre",
    bottom:"0",
    left:"0"
    
  }
  return (
    <footer className='bg-dark text-light py-3'style={footerStyle}>
      <p className='text-center'>
        Copyright &copy; MyTodosList.com
      </p>
    </footer>
  );
};


export default Footer;