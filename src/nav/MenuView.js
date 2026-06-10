import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const MenuView = ({ data }) => {
  const [fold, setFold] = useState(false);

  useEffect(() => {}, []);

  return (
    <aside className={'menu-' + (fold ? 'fold' : 'normal')}>
      <header className="menu-header">
        <img className="logo" src="/img/header_logo.png" />
        <button
          className="fold-btn"
          onClick={(e) => {
            setFold((s) => !s);
          }}
        >
          <img className="arrow" src="/img/icon_back.png" />
          <div className="sm-set">
            <img className="" src="/img/icon_menu_sm.png" />
            <span>메뉴</span>
          </div>
        </button>
      </header>
      <ul className="menu-list active">
        {data.map((data, index) => (
          <li>
            <a className="item" href="#">
              <div className="icon">
                <img className="on" src={'/img/icon_' + data.key + '_on.png'} />
                <img className="off" src={'/img/icon_' + data.key + '.png'} />
              </div>
              <p>{data.title}</p>
              <img className="arrow" src="/img/arr_menu.png" />
            </a>
            <div className="sub-list">
              {data.items?.map((items) => (
                <Link className="sub-item" to={`${items.link}`}>
                  <div className="bullet">{items.bullet}</div>
                  <span>{items.item}</span>
                </Link>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default MenuView;
