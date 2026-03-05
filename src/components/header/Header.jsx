import "./header.css"

function Header() {
  return (
    <header>
      <div className="container navbar">
        <a href="">Logo</a>
        <ul className="menus">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
          <li>
            <a href="">Blog</a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
