import { ShieldCheck, Menu } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={23} />
          </div>
          <span>FileSure</span>
          <span className="brand-divider">/</span>
          <span className="brand-product">CIN Checker</span>
        </div>

        <div className="header-right">
          <span className="status-dot"></span>
          <span className="header-status">Validation tool</span>
          <button className="menu-button" aria-label="Menu">
            <Menu size={21} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
