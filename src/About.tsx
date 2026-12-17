const About = () => {
  return (
    <header className='about'>
      <h1 className='heading'>About Dev Jackson Wamai M.</h1>

      <img className='pic' src='../pic.jpeg' alt='Jackson image'></img>

      <p className='info'>
        Education Background:
      </p>
        <table className='table'>
          <tr  className='header'>
            <th>Qualification </th>
            <th>Institution </th>
            <th>Year  </th>
          </tr>
          <tr>
            <td>1. Bachelors degree in IT  </td>
            <td>Kirinyaga University  </td>
            <td>2030</td>
          </tr>
          <tr>
            <td>2. Data Analysis </td>
            <td>KESAP Reaserch Center </td>
            <td>2026</td>
          </tr>

          <tr>
            <td>3. Graphic Design</td>
            <td>Ubuntu College</td>
            <td>2024</td>
          </tr>

        </table>
     
    </header>
  )
}

export default About;
