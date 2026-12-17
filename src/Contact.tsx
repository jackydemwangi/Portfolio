const Contact = () => {
  return (
    <header className='contact'>
      <h1 className='topic'>Contact</h1>

      <p className='text'>Let’s build something together!
         Open to tech collaborations, <b>freelance projects, and connecting with fellow developers.</b>
         If you have an idea or need an extra set of hands on a build, reach out—let’s make it happen.</p>

      <form className='form'>
        <label for='Name'>Name: </label>
        <input type='text' id='Name' placeholder='Jakes William M.' />
        
        <label for='email'>Email:</label>
        <input type='' id='Name' placeholder='e.g joe@gmail.com' />
         

        <p>Select field of collaboration:</p>
        <select>
          <option>Software Engeneering</option>
          <option>Cybersecurity</option>
          <option>Full stack & Mobile Development</option>
          <option>Data Analysis</option>
        </select>

      </form>

      <button type='submit'>Submit</button>
    </header>
  )
}

export default Contact;