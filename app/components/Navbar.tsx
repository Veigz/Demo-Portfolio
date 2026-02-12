import Picture from 'next/image';

export default function Navbar(){
    return(
        <nav className="navbar">
           <Picture src="/logo.png" alt="Logo" width={50} height={50} className="logo-image" />
            <h1 className="heading1"> Bryan Alves</h1>
            <ul className="nav-links">
                <li><a className= "paragraph">Projects</a></li>
                <li><a className= "paragraph">Contact</a></li>
            </ul>
        </nav>
    )

}