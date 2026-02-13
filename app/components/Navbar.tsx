import Picture from 'next/image';

export default function Navbar(){
    return(
        <div className= "nav_div">
        <nav className="navbar">
           <Picture src="/logo.png" alt="Logo" width={208} height={187} className="logo-image" />
            <h1 className="heading1"> Bryan Alves</h1>
            <ul className="nav-links">
                <li><a className= "paragraph">Projects</a></li>
                <li><a className= "paragraph">Contact</a></li>
            </ul>
        </nav>
        </div>
    )

}