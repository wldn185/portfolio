import { TiWeatherPartlySunny } from "react-icons/ti";
import { IoSettingsSharp } from "react-icons/io5";

function Header() {
  return (
    <>
      <header>
        <div className="header-top flex f-jc-sb">
          <div className="today round-box-pill-sm flex ai-c">
            2027. 00. 00. Mon
          </div>
          <div className="flex ai-c">
            <button className="weather round-box-pill-sm flex ai-c">
              <span className="weather-icon">
                <TiWeatherPartlySunny />
              </span>
              <span className="temperaturer">7°C / 4°C</span>
            </button>
            <button className="settings round-box-pill-sm flex ai-c">
              <IoSettingsSharp />
            </button>
          </div>
        </div>
        {/* <nav className="round-box-sm">
          <ul className="flex">
            <li className="on">
              <a href="javascript(0);">About</a>
            </li>
            <li>
              <a href="javascript(0);">Works</a>
            </li>
            <li>
              <a href="javascript(0);">Games</a>
            </li>
            <li>
              <a href="javascript(0);">Contact</a>
            </li>
          </ul>
        </nav> */}
      </header>
    </>
  );
}

export default Header;
