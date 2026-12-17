function Message(){
    return( 
    <>

      <header className='home'>

        <label className='search' for='search'>Search:</label>
         <input type='text' placeholder='Search' />  

        <h1 className="title">Jackson Wamai M.</h1>
        <div className='details'>
        <p>I am a multidisciplinary technologist whose background bridges: 
             <b> software engineering | security | data | design.</b> 
             Instead of staying in a single lane, 
             I focus on the full lifecycle of digital products; <i>
                from designing intuitive interfaces and building web and mobile applications, 
             to securing those systems and analyzing the data they generate.
             </i>
        </p>
        
        <h5>Technical Background:</h5>

    <ul className='block'>
    <li>Full-Stack & Mobile Development</li>
    <li>Cyber Security and Networking</li>
    <li>Data Analysis</li>
    <li>Mulitimedia and Graphic design</li>
   </ul>
   </div>

   <footer className='footer'>
    <p>Copyright @ 2026 | Dev. Jackson Wamai M. | All rights reserved</p>
   </footer>

   </header>
   </>
    )
}

export default Message;